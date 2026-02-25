import { useEditorToolbar } from '../use-editor-toolbar';
import { MAX_FONT_SIZE } from './font-size-dropdown.constants';

export const useFontSizeDropdown = () => {
  const { fontSize, handleFontSizeChange } = useEditorToolbar();

  const handleSizeChangeInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFontSizeChange(
      `${Math.min(MAX_FONT_SIZE, Number(e.target.value))}px`
    );
  };

  return {
    fontSize,
    handleFontSizeChange,
    handleSizeChangeInput,
  };
};
