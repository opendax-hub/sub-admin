import React, { useEffect, useState } from 'react';
import { EditorState, convertFromHTML, ContentState } from 'draft-js';
import { Editor } from 'react-draft-wysiwyg';
import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';
import { stateToHTML } from 'draft-js-export-html';

interface Props {
  value?: string; // expected to be HTML
  toolbarHidden?: boolean;
  onChange: (value: string) => void;
}

const DEFAULT_TEXT = '';

const BodyEditor: React.FC<Props> = ({
  value,
  toolbarHidden = false,
  onChange,
}) => {
  const [editorState, setEditorState] = useState<EditorState>(() => {
    if (value) {
      const blocksFromHTML = convertFromHTML(value);
      if (blocksFromHTML) {
        const contentState = ContentState.createFromBlockArray(
          blocksFromHTML.contentBlocks,
          blocksFromHTML.entityMap
        );
        return EditorState.createWithContent(contentState);
      }
    }
    return EditorState.createWithContent(
      ContentState.createFromText(DEFAULT_TEXT)
    );
  });

  // Convert the DraftJS content state to HTML on every update
  useEffect(() => {
    const content = editorState.getCurrentContent();
    const html = stateToHTML(content);
    onChange(html);
  }, [editorState, onChange]);

  return (
    <div className='bg-white text-black rounded border border-gray-400' style={{ minHeight: '500px' }}>
      <Editor
        editorState={editorState}
        onEditorStateChange={setEditorState}
        toolbar={{
          options: [
            'inline',
            'blockType',
            'list',
            'textAlign',
            'link',
            'emoji',
          ],
          inline: {
            options: ['bold', 'italic', 'underline', 'strikethrough'],
          },
        }}
        toolbarHidden={toolbarHidden}
        editorClassName='px-3 min-h-[150px]'
        wrapperClassName='border border-gray-300'
        toolbarClassName='border-b'
        placeholder='Enter body content here...'
      />
    </div>
  );
};

export default BodyEditor;
