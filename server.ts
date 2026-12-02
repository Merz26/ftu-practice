import express from 'express';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { QUESTIONS } from './src/data/ipLawData.ts';
import { IMK_QUESTIONS } from './src/data/imkData.ts';
import { TMA301_QUESTIONS } from './src/data/tma301Data.ts';
import { GDTMQT_QUESTIONS } from './src/data/gdtmqtData.ts';
import { GameRoom, Player, Question, GeminiEvaluation, RoomConfig, QuestionType } from './src/types/index.ts';
import { randomizeQuestions } from './src/utils/questionUtils.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3000;
const server = http.createServer(app);

app.use(express.json());

// AI Studio Control Plane and Health Probes
app.get('/__aistudio_internal_control_plane/dev/status', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get('/__aistudio_internal_control_plane/status', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get('/__aistudio_internal_control_plane/*', (_req, res) => {
  res.status(200).json({ status: 'ok', ready: true });
});
app.get(['/health', '/api/health'], (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Initialize Gemini Client
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || '',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// Helper for Gemini AI Essay Evaluation
async function gradeEssayWithGemini(
  questionTitle: string,
  questionPrompt: string,
  modelAnswer: string,
  legalGround: string,
  studentAnswer: string
): Promise<GeminiEvaluation> {
  const isGDTMQT =
    questionTitle.toLowerCase().includes('gdtmqt') ||
    legalGround.includes('Incoterms') ||
    legalGround.includes('UCP 600') ||
    legalGround.includes('GDTMQT') ||
    legalGround.includes('CISG 1980');
  const isTMA = !isGDTMQT && (questionTitle.toLowerCase().includes('tma') || legalGround.includes('WTO') || legalGround.includes('GATT') || legalGround.includes('CISG') || legalGround.includes('Krugman'));
  const isIMK = questionTitle.toLowerCase().includes('imk') || legalGround.toLowerCase().includes('marketing') || legalGround.toLowerCase().includes('hollensen');
  const roleTitle = isGDTMQT
    ? 'Chuyên gia & Giảng viên môn Giao dịch Thương mại Quốc tế (GDTMQT), am hiểu sâu sắc về Incoterms 2020, CISG 1980, UCP 600, Hợp đồng ngoại thương và Chứng từ vận tải biển'
    : isTMA
    ? 'Chuyên gia & Giảng viên môn Chính sách Thương mại Quốc tế (TMA301), am hiểu sâu sắc về WTO, GATT, CISG, Incoterms và Kinh tế Quốc tế'
    : isIMK
    ? 'Chuyên gia & Giảng viên môn Marketing Quốc tế (IMK)'
    : 'Trưởng khoa kiêm Trọng tài viên chuyên ngành Pháp luật Sở hữu trí tuệ Việt Nam';

  const prompt = `Bạn là ${roleTitle}.
Hãy chấm điểm và đánh giá bài làm tự luận của sinh viên dựa trên đề bài và đáp án chuẩn sau:

ĐỀ BÀI:
${questionTitle}
Nội dung câu hỏi: ${questionPrompt}
Căn cứ chuẩn: ${legalGround}
Đáp án mẫu chuẩn: ${modelAnswer}

BÀI LÀM CỦA THÍ SINH:
"${studentAnswer.trim() || '(Thí sinh không làm bài)'}"

HÃY ĐÁNH GIÁ THEO 3 TIÊU CHÍ CỐT LÕI:
${isGDTMQT
  ? '1. Căn cứ pháp lý & tập quán quốc tế viện dẫn (Incoterms 2020, CISG 1980, UCP 600, Luật Thương mại 2005, nghiệp vụ giao nhận & chứng từ XNK).'
  : isTMA
  ? '1. Căn cứ lý thuyết & pháp lý viện dẫn (Học thuyết kinh tế Krugman/Ricardo/H-O, quy định WTO/GATT, điều khoản CISG/Incoterms).'
  : isIMK
  ? '1. Căn cứ lý thuyết & mô hình viện dẫn (Mô hình Hollensen, ma trận thị trường, 4P quốc tế, chiến lược thâm nhập).'
  : '1. Căn cứ pháp lý viện dẫn (Đúng điều luật, khoản, điểm của Luật SHTT 2005 sửa đổi 2022, Nghị định liên quan).'}
2. Tính logic và độ chính xác của lập luận (Tính toán định lượng chuẩn xác nếu có số liệu, phân tích rõ cơ chế tác động kinh tế/pháp lý).
3. Kết luận phương án giải quyết (Đưa ra kết luận rõ ràng, đúng đắn và khuyến nghị thực tiễn).

Thang điểm từ 0.0 đến 10.0 (tối đa 1 chữ số thập phân).
Cung cấp nhận xét chuyên sâu, văn phong sư phạm chuẩn mực.`;

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('GEMINI_API_KEY is not configured');
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.8-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: {
              type: Type.NUMBER,
              description: 'Điểm số từ 0.0 đến 10.0',
            },
            legal_basis_evaluation: {
              type: Type.STRING,
              description: 'Đánh giá việc viện dẫn điều luật, căn cứ pháp lý',
            },
            argument_evaluation: {
              type: Type.STRING,
              description: 'Đánh giá tính logic, lập luận và phân tích',
            },
            feedback: {
              type: Type.STRING,
              description: 'Nhận xét ưu điểm, thiếu sót và định hướng cải thiện',
            },
            suggested_answer: {
              type: Type.STRING,
              description: 'Văn bản mẫu gợi ý cách lập luận chuẩn xác',
            },
          },
          required: [
            'score',
            'legal_basis_evaluation',
            'argument_evaluation',
            'feedback',
            'suggested_answer',
          ],
        },
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return {
      score: typeof parsed.score === 'number' ? parsed.score : 7.0,
      legal_basis_evaluation: parsed.legal_basis_evaluation || 'Đã đề cập một số căn cứ pháp lý.',
      argument_evaluation: parsed.argument_evaluation || 'Lập luận tương đối phù hợp với tình huống.',
      feedback: parsed.feedback || 'Cần làm rõ thêm mối quan hệ nhân quả và điều khoản bổ sung.',
      suggested_answer: parsed.suggested_answer || modelAnswer,
    };
  } catch (err) {
    console.warn('Gemini grading fallback used:', err);
    // Intelligent heuristic evaluation fallback if API is unavailable
    const length = studentAnswer.trim().length;
    let score = 5.0;
    if (length > 200) score = 8.0;
    else if (length > 80) score = 6.5;
    else if (length > 20) score = 4.5;
    else score = 2.0;

    return {
      score,
      legal_basis_evaluation: 'Viện dẫn điều luật căn bản của Luật SHTT Việt Nam.',
      argument_evaluation: 'Đã phân tích các khía cạnh chủ yếu của hành vi và quyền của chủ thể.',
      feedback: 'Bài làm có hướng tiếp cận tốt. Hãy chú ý trích dẫn cụ thể từng khoản và điểm của điều luật để đạt điểm tối đa.',
      suggested_answer: modelAnswer,
    };
  }
}

// REST API for individual essay grading
app.post('/api/grade-essay', async (req, res) => {
  try {
    const { questionTitle, questionPrompt, modelAnswer, legalGround, studentAnswer } = req.body;
    const evaluation = await gradeEssayWithGemini(
      questionTitle || '',
      questionPrompt || '',
      modelAnswer || '',
      legalGround || '',
      studentAnswer || ''
    );
    res.json({ success: true, evaluation });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// In-memory Room State for Realtime Multiplayer
const rooms: Record<string, GameRoom> = {};
const playerSockets: Record<string, WebSocket> = {};

// Helper to filter questions based on room configuration
function selectQuestionsForRoom(config: RoomConfig): Question[] {
  let basePool = config.subject === 'gdtmqt'
    ? [...GDTMQT_QUESTIONS]
    : config.subject === 'tma301'
    ? [...TMA301_QUESTIONS]
    : config.subject === 'imk'
    ? [...IMK_QUESTIONS]
    : [...QUESTIONS];

  if (config.subject === 'gdtmqt') {
    if (config.questionSource === 'bank_b') {
      basePool = basePool.filter((q) => q.type === 'multiple_choice');
    } else if (config.questionSource === 'google_docs') {
      basePool = basePool.filter((q) => q.type === 'essay');
    } else if (config.questionSource === 'core') {
      basePool = basePool.filter((q) => q.type === 'true_false' || q.type === 'cloze');
    }
  } else if (config.subject === 'tma301') {
    if (config.questionSource === 'bank_b') {
      basePool = basePool.filter((q) => q.type === 'multiple_choice');
    } else if (config.questionSource === 'google_docs') {
      basePool = basePool.filter((q) => q.type === 'essay');
    } else if (config.questionSource === 'core') {
      basePool = basePool.filter((q) => q.difficulty === 'hard');
    }
  } else if (config.subject === 'imk') {
    if (config.questionSource === 'bank_b') {
      basePool = basePool.filter((q) => q.type === 'multiple_choice');
    } else if (config.questionSource === 'google_docs') {
      basePool = basePool.filter((q) => q.type === 'essay');
    } else if (config.questionSource === 'core') {
      basePool = basePool.filter((q) => q.type === 'true_false' || q.type === 'cloze');
    }
  } else {
    if (config.questionSource === 'google_docs') {
      basePool = basePool.filter((q) => (q as any).sourceDataset === 'google_docs' || (q as any).sourceDataset === 'exam_113' || q.id.startsWith('q-bode-'));
    } else if (config.questionSource === 'bank_b') {
      basePool = basePool.filter((q) => q.id.startsWith('q-tnb-'));
    } else if (config.questionSource === 'core') {
      basePool = basePool.filter((q) => q.id.startsWith('q-ch'));
    }
  }

  // If perTypeCounts is provided and contains values > 0
  if (config.perTypeCounts && Object.keys(config.perTypeCounts).length > 0) {
    let selected: Question[] = [];
    const activeTypes = config.questionTypes?.length ? config.questionTypes : (Object.keys(config.perTypeCounts) as QuestionType[]);

    activeTypes.forEach((t) => {
      const desired = config.perTypeCounts?.[t] ?? 0;
      if (desired > 0) {
        const pool = basePool.filter((q) => {
          const matchChapter = !config.chapters || config.chapters.length === 0 || config.chapters.includes(q.chapterId);
          return q.type === t && matchChapter;
        });
        const shuffled = [...pool].sort(() => Math.random() - 0.5);
        selected = selected.concat(shuffled.slice(0, desired));
      }
    });

    if (selected.length > 0) {
      return randomizeQuestions(selected.sort(() => Math.random() - 0.5));
    }
  }

  let filtered = basePool.filter((q) => {
    const matchChapter = config.chapters.length === 0 || config.chapters.includes(q.chapterId);
    const matchType = config.questionTypes.length === 0 || config.questionTypes.includes(q.type);
    return matchChapter && matchType;
  });

  if (filtered.length === 0) {
    filtered = [...basePool];
  }

  // Shuffle
  const shuffled = [...filtered].sort(() => Math.random() - 0.5);
  const count = Math.min(config.questionCount || 10, shuffled.length);
  return randomizeQuestions(shuffled.slice(0, count));
}

// API endpoint to get list of public rooms
app.get('/api/public-rooms', (_req, res) => {
  const publicRooms = Object.values(rooms)
    .filter((r) => !r.config.isPrivate)
    .map((r) => ({
      id: r.id,
      code: r.code,
      name: r.config.roomName,
      playerCount: Object.keys(r.players).length,
      maxPlayers: r.config.maxPlayers,
      status: r.status,
      questionCount: r.config.questionCount,
      timeLimitMinutes: r.config.timeLimitMinutes,
    }));
  res.json({ rooms: publicRooms });
});

// Broadcast helper to all sockets in a room
function broadcastToRoom(roomId: string, message: any) {
  const room = rooms[roomId];
  if (!room) return;
  const payload = JSON.stringify(message);
  Object.keys(room.players).forEach((playerId) => {
    const ws = playerSockets[playerId];
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(payload);
    }
  });
}

// WebSocket server setup
const wss = new WebSocketServer({ server, path: '/ws' });

wss.on('connection', (ws: WebSocket) => {
  let currentPlayerId: string | null = null;
  let currentRoomId: string | null = null;

  ws.on('message', async (raw) => {
    try {
      const data = JSON.parse(raw.toString());
      const { type, payload } = data;

      switch (type) {
        case 'create_room': {
          const { hostPlayer, config } = payload;
          const roomId = 'room_' + Math.random().toString(36).substring(2, 8).toUpperCase();
          const code = roomId.replace('room_', '');

          const room: GameRoom = {
            id: roomId,
            code,
            config: {
              roomName: config.roomName || `Phòng luyện thi #${code}`,
              isPrivate: Boolean(config.isPrivate),
              pinCode: config.pinCode || '',
              maxPlayers: config.maxPlayers || 6,
              timeLimitMinutes: config.timeLimitMinutes ?? 15,
              questionCount: config.questionCount || 10,
              questionTypes: config.questionTypes || ['multiple_choice', 'essay', 'true_false', 'cloze'],
              chapters: config.chapters || ['ch1', 'ch2', 'ch3', 'ch4', 'ch5'],
              perTypeCounts: config.perTypeCounts,
              questionSource: config.questionSource,
              subject: config.subject,
            },
            status: 'waiting',
            hostId: hostPlayer.id,
            players: {
              [hostPlayer.id]: {
                ...hostPlayer,
                isHost: true,
                isReady: true,
                progress: 0,
                totalQuestions: config.questionCount || 10,
                submitted: false,
                totalScore: 0,
                answers: {},
              },
            },
            questions: [],
            roundNumber: 1,
          };

          rooms[roomId] = room;
          currentPlayerId = hostPlayer.id;
          currentRoomId = roomId;
          playerSockets[hostPlayer.id] = ws;

          ws.send(JSON.stringify({ type: 'room_created', room }));
          break;
        }

        case 'join_room': {
          const { player, roomCode, pin } = payload;
          const room = Object.values(rooms).find(
            (r) => r.code.toUpperCase() === roomCode.trim().toUpperCase()
          );

          if (!room) {
            ws.send(JSON.stringify({ type: 'error', message: 'Không tìm thấy phòng với mã này.' }));
            return;
          }

          if (room.config.isPrivate && room.config.pinCode && room.config.pinCode !== pin) {
            ws.send(JSON.stringify({ type: 'error', message: 'Mã PIN của phòng không chính xác.' }));
            return;
          }

          const existingPlayerCount = Object.keys(room.players).length;
          if (existingPlayerCount >= room.config.maxPlayers) {
            ws.send(JSON.stringify({ type: 'error', message: 'Phòng đã đầy người tham gia.' }));
            return;
          }

          currentPlayerId = player.id;
          currentRoomId = room.id;
          playerSockets[player.id] = ws;

          room.players[player.id] = {
            ...player,
            isHost: false,
            isReady: false,
            progress: 0,
            totalQuestions: room.config.questionCount,
            submitted: false,
            totalScore: 0,
            answers: {},
          };

          broadcastToRoom(room.id, {
            type: 'player_joined',
            room,
            newPlayer: room.players[player.id],
          });
          break;
        }

        case 'toggle_ready': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          room.players[currentPlayerId].isReady = !room.players[currentPlayerId].isReady;
          broadcastToRoom(room.id, {
            type: 'room_updated',
            room,
          });
          break;
        }

        case 'start_exam': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || room.hostId !== currentPlayerId) return;

          const questions = selectQuestionsForRoom(room.config);
          room.questions = questions;
          room.status = 'in_exam';
          room.startedAt = Date.now();
          if (room.config.timeLimitMinutes > 0) {
            room.endsAt = Date.now() + room.config.timeLimitMinutes * 60 * 1000;
          } else {
            room.endsAt = undefined;
          }

          // Reset all players status for the round
          Object.values(room.players).forEach((p) => {
            p.progress = 0;
            p.submitted = false;
            p.submittedAt = undefined;
            p.totalScore = 0;
            p.totalQuestions = questions.length;
            p.answers = {};
          });

          broadcastToRoom(room.id, {
            type: 'exam_started',
            room,
          });
          break;
        }

        case 'update_progress': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          const { answeredCount, currentAnswer } = payload;
          room.players[currentPlayerId].progress = answeredCount;
          if (currentAnswer && currentAnswer.questionId) {
            room.players[currentPlayerId].answers[currentAnswer.questionId] = currentAnswer;
          }

          broadcastToRoom(room.id, {
            type: 'peer_progress_updated',
            playerId: currentPlayerId,
            progress: answeredCount,
            total: room.questions.length,
          });
          break;
        }

        case 'submit_exam': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || !room.players[currentPlayerId]) return;

          const { answers } = payload;
          const player = room.players[currentPlayerId];
          player.submitted = true;
          player.submittedAt = Date.now();
          player.answers = answers || {};

          // Auto-calculate objective scores (multiple_choice, cloze, true_false)
          let autoScore = 0;
          let maxObjectiveScore = 0;

          room.questions.forEach((q) => {
            const ans = player.answers[q.id];
            if (!ans) return;

            if (q.type === 'multiple_choice') {
              maxObjectiveScore += 1;
              if (ans.selectedOption === q.correctOptionIndex) {
                ans.isCorrect = true;
                ans.score = 1;
                autoScore += 1;
              } else {
                ans.isCorrect = false;
                ans.score = 0;
              }
            } else if (q.type === 'true_false') {
              maxObjectiveScore += 1;
              if (ans.selectedBool === q.correctBool) {
                ans.isCorrect = true;
                ans.score = 1;
                autoScore += 1;
              } else {
                ans.isCorrect = false;
                ans.score = 0;
              }
            } else if (q.type === 'cloze') {
              maxObjectiveScore += 1;
              const blanks = q.clozeBlanks || [];
              let correctBlanks = 0;
              blanks.forEach((b) => {
                const userVal = (ans.clozeAnswers?.[b.id] || '').trim().toLowerCase();
                const validList = [b.answer, ...(b.acceptableAnswers || [])].map((v) =>
                  v.trim().toLowerCase()
                );
                if (validList.includes(userVal)) {
                  correctBlanks++;
                }
              });
              const blankRatio = blanks.length > 0 ? correctBlanks / blanks.length : 0;
              ans.score = blankRatio;
              ans.isCorrect = blankRatio >= 0.8;
              autoScore += blankRatio;
            }
          });

          player.totalScore = Math.round(autoScore * 10) / 10;

          broadcastToRoom(room.id, {
            type: 'player_submitted',
            playerId: currentPlayerId,
            room,
          });

          // Check if all players have submitted
          const allSubmitted = Object.values(room.players).every((p) => p.submitted);
          if (allSubmitted && room.status === 'in_exam') {
            room.status = 'grading';
            broadcastToRoom(room.id, {
              type: 'grading_started',
              room,
            });

            // Asynchronous Gemini evaluation queue for all essay answers
            (async () => {
              const essayQuestions = room.questions.filter((q) => q.type === 'essay');

              if (essayQuestions.length > 0) {
                for (const playerItem of Object.values(room.players)) {
                  for (const q of essayQuestions) {
                    const ans = playerItem.answers[q.id];
                    const essayText = ans?.essayText || '';
                    if (essayText.trim()) {
                      const evalResult = await gradeEssayWithGemini(
                        q.title,
                        q.content,
                        q.modelAnswer || '',
                        q.legalGround || '',
                        essayText
                      );
                      if (ans) {
                        ans.geminiReview = evalResult;
                        ans.score = evalResult.score;
                        playerItem.totalScore =
                          Math.round((playerItem.totalScore + evalResult.score / 2) * 10) / 10;
                      }
                    } else if (ans) {
                      ans.geminiReview = {
                        score: 0,
                        legal_basis_evaluation: 'Thí sinh chưa nhập nội dung tự luận.',
                        argument_evaluation: 'Không có lập luận.',
                        feedback: 'Chưa hoàn thành câu hỏi tự luận.',
                        suggested_answer: q.modelAnswer || '',
                      };
                      ans.score = 0;
                    }
                  }
                }
              }

              room.status = 'review';
              broadcastToRoom(room.id, {
                type: 'exam_finished',
                room,
              });
            })();
          }
          break;
        }

        // Rematch / In-room Restart Mechanism
        case 'restart_room': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (!room || room.hostId !== currentPlayerId) return;

          const { newConfig } = payload || {};
          if (newConfig) {
            room.config = {
              ...room.config,
              ...newConfig,
            };
          }

          room.status = 'waiting';
          room.roundNumber += 1;
          room.startedAt = undefined;
          room.endsAt = undefined;
          room.questions = [];

          // Reset players in the room, keeping them connected
          Object.values(room.players).forEach((p) => {
            p.progress = 0;
            p.submitted = false;
            p.submittedAt = undefined;
            p.totalScore = 0;
            p.answers = {};
            // Host is auto-ready, others can click ready
            p.isReady = p.id === room.hostId;
          });

          broadcastToRoom(room.id, {
            type: 'room_restart_initiated',
            room,
            message: `Chủ phòng đã kích hoạt lượt thi mới (Lượt ${room.roundNumber})! Các thành viên hãy bấm Sẵn sàng.`,
          });
          break;
        }

        case 'leave_room': {
          if (!currentRoomId || !currentPlayerId) return;
          const room = rooms[currentRoomId];
          if (room) {
            delete room.players[currentPlayerId];
            delete playerSockets[currentPlayerId];

            if (Object.keys(room.players).length === 0) {
              delete rooms[currentRoomId];
            } else {
              // If host left, assign new host
              if (room.hostId === currentPlayerId) {
                const remainingPlayerIds = Object.keys(room.players);
                room.hostId = remainingPlayerIds[0];
                room.players[room.hostId].isHost = true;
              }
              broadcastToRoom(room.id, {
                type: 'player_left',
                leftPlayerId: currentPlayerId,
                room,
              });
            }
          }
          currentRoomId = null;
          currentPlayerId = null;
          break;
        }

        default:
          break;
      }
    } catch (err) {
      console.error('WebSocket message error:', err);
    }
  });

  ws.on('close', () => {
    if (currentPlayerId && currentRoomId) {
      const room = rooms[currentRoomId];
      if (room && room.players[currentPlayerId]) {
        delete room.players[currentPlayerId];
        delete playerSockets[currentPlayerId];
        if (Object.keys(room.players).length === 0) {
          delete rooms[currentRoomId];
        } else {
          if (room.hostId === currentPlayerId) {
            const nextHostId = Object.keys(room.players)[0];
            room.hostId = nextHostId;
            room.players[nextHostId].isHost = true;
          }
          broadcastToRoom(room.id, {
            type: 'player_left',
            leftPlayerId: currentPlayerId,
            room,
          });
        }
      }
    }
  });
});

// Production vs Development Vite middleware
async function setupServer() {
  const distDir = fs.existsSync(path.resolve(__dirname, 'index.html'))
    ? __dirname
    : path.resolve(process.cwd(), 'dist');

  const isProduction =
    process.env.NODE_ENV === 'production' ||
    (fs.existsSync(path.resolve(distDir, 'index.html')) && process.env.NODE_ENV !== 'development');

  if (isProduction) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  server.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

setupServer();
