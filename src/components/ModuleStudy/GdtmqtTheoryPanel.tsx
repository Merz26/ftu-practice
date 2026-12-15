import React from 'react';
import { GDTMQT_THEORY_LIST } from '../../data/gdtmqtTheory';
import { TheoryView } from './TheoryView';

interface GdtmqtTheoryPanelProps {
  onJumpToChapterPractice?: (chapterId: string) => void;
}

export const GdtmqtTheoryPanel: React.FC<GdtmqtTheoryPanelProps> = ({
  onJumpToChapterPractice,
}) => {
  return (
    <TheoryView
      chapters={GDTMQT_THEORY_LIST}
      onJumpToChapterPractice={onJumpToChapterPractice}
    />
  );
};

export default GdtmqtTheoryPanel;
