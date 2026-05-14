"use client";

import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Underline from '@tiptap/extension-underline';
import TextAlign from '@tiptap/extension-text-align';
import { Color } from '@tiptap/extension-color';
import { TextStyle } from '@tiptap/extension-text-style';
import Highlight from '@tiptap/extension-highlight';
import FontFamily from '@tiptap/extension-font-family';
import Placeholder from '@tiptap/extension-placeholder';
import Link from '@tiptap/extension-link';
import Image from '@tiptap/extension-image';
import { Table } from '@tiptap/extension-table';
import { TableRow } from '@tiptap/extension-table-row';
import { TableCell } from '@tiptap/extension-table-cell';
import { TableHeader } from '@tiptap/extension-table-header';
import CharacterCount from '@tiptap/extension-character-count';
import Subscript from '@tiptap/extension-subscript';
import Superscript from '@tiptap/extension-superscript';
import Blockquote from '@tiptap/extension-blockquote';
import CodeBlock from '@tiptap/extension-code-block';
import { useState } from 'react';

const MenuBar = ({ editor }) => {
  const [showColors, setShowColors] = useState(false);
  
  if (!editor) {
    return null;
  }

  const btnClass = (isActive = false) => 
    `w-8 h-8 rounded text-[#94a3b8] flex items-center justify-center transition-colors hover:bg-[#3f3f3f] hover:text-white ${
      isActive ? 'bg-[#00e5ff20] text-[#00e5ff] border border-[#00e5ff40]' : 'border border-transparent'
    }`;

  const addLink = () => {
    const url = window.prompt('URL');
    if (url) {
      editor.chain().focus().setLink({ href: url }).run();
    }
  };

  const insertTable = () => {
    editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run();
  };

  const colors = ['#000000', '#ffffff', '#ef4444', '#f97316', '#eab308', '#22c55e', '#06b6d4', '#3b82f6', '#a855f7', '#ec4899'];

  return (
    <div className="bg-[#1e1e1e] border-b border-gray-800 p-2 flex flex-wrap gap-2 items-center relative z-10">
      {/* GROUP 1 — History */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()} className={btnClass()}>
          &#x21A9;
        </button>
        <button type="button" onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()} className={btnClass()}>
          &#x21AA;
        </button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 2 — Text Style */}
      <div className="flex items-center gap-1">
        <select 
          onChange={(e) => editor.chain().focus().setFontFamily(e.target.value).run()}
          className="bg-transparent text-[#94a3b8] hover:text-white border-none outline-none text-sm cursor-pointer w-24 appearance-none"
        >
          <option value="">Normal</option>
          <option value="Arial">Arial</option>
          <option value="Georgia">Georgia</option>
          <option value="Courier New">Courier New</option>
          <option value="Times New Roman">Times New Roman</option>
        </select>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()} className={btnClass(editor.isActive('heading', { level: 1 }))}>H1</button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()} className={btnClass(editor.isActive('heading', { level: 2 }))}>H2</button>
        <button type="button" onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()} className={btnClass(editor.isActive('heading', { level: 3 }))}>H3</button>
        <button type="button" onClick={() => editor.chain().focus().setParagraph().run()} className={btnClass(editor.isActive('paragraph'))}>P</button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 3 — Basic Formatting */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btnClass(editor.isActive('bold'))}><b>B</b></button>
        <button type="button" onClick={() => editor.chain().focus().toggleItalic().run()} className={btnClass(editor.isActive('italic'))}><i>I</i></button>
        <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={btnClass(editor.isActive('underline'))}><u>U</u></button>
        <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={btnClass(editor.isActive('strike'))}><s>S</s></button>
        <button type="button" onClick={() => editor.chain().focus().toggleSubscript().run()} className={btnClass(editor.isActive('subscript'))}>X₂</button>
        <button type="button" onClick={() => editor.chain().focus().toggleSuperscript().run()} className={btnClass(editor.isActive('superscript'))}>X²</button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 4 — Text Color */}
      <div className="flex items-center gap-1 relative">
        <div className="relative">
          <button type="button" onClick={() => setShowColors(!showColors)} className={btnClass()}>
            <span style={{ borderBottom: '3px solid', paddingBottom: '2px' }}>A</span>
          </button>
          {showColors && (
            <div className="absolute top-10 left-0 bg-[#1e1e1e] border border-gray-700 p-2 rounded shadow-xl flex gap-1 z-50">
              {colors.map(color => (
                <button 
                  key={color} 
                  type="button" 
                  onClick={() => { editor.chain().focus().setColor(color).run(); setShowColors(false); }}
                  className="w-6 h-6 rounded border border-gray-600"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          )}
        </div>
        <div className="relative group">
           <input 
              type="color" 
              onInput={(e) => editor.chain().focus().toggleHighlight({ color: e.target.value }).run()}
              className="w-8 h-8 p-1 bg-transparent cursor-pointer rounded opacity-0 absolute inset-0 z-10"
              title="Highlight Color"
            />
            <button type="button" className={btnClass(editor.isActive('highlight'))}>
               🖍️
            </button>
        </div>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 5 — Alignment */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('left').run()} className={btnClass(editor.isActive({ textAlign: 'left' }))}>⇤</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('center').run()} className={btnClass(editor.isActive({ textAlign: 'center' }))}>⇥⇤</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('right').run()} className={btnClass(editor.isActive({ textAlign: 'right' }))}>⇥</button>
        <button type="button" onClick={() => editor.chain().focus().setTextAlign('justify').run()} className={btnClass(editor.isActive({ textAlign: 'justify' }))}>≡</button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 6 — Lists */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btnClass(editor.isActive('bulletList'))}>•</button>
        <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btnClass(editor.isActive('orderedList'))}>1.</button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 7 — Indentation */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().sinkListItem('listItem').run()} className={btnClass()}>→</button>
        <button type="button" onClick={() => editor.chain().focus().liftListItem('listItem').run()} className={btnClass()}>←</button>
      </div>

      <div className="w-px h-6 bg-gray-700 mx-1"></div>

      {/* GROUP 8 — Insert */}
      <div className="flex items-center gap-1">
        <button type="button" onClick={() => editor.chain().focus().toggleBlockquote().run()} className={btnClass(editor.isActive('blockquote'))}>&quot; &quot;</button>
        <button type="button" onClick={() => editor.chain().focus().toggleCodeBlock().run()} className={btnClass(editor.isActive('codeBlock'))}>&lt;/&gt;</button>
        <button type="button" onClick={() => editor.chain().focus().setHorizontalRule().run()} className={btnClass()}>―</button>
        <button type="button" onClick={addLink} className={btnClass(editor.isActive('link'))}>🔗</button>
        <button type="button" onClick={insertTable} className={btnClass()}>▦</button>
      </div>

      <div className="flex-grow"></div>

      {/* GROUP 9 — Right side */}
      <div className="flex items-center gap-4">
        <span className="text-xs text-gray-400">
          Words: {editor.storage.characterCount.words()} | Chars: {editor.storage.characterCount.characters()}
        </span>
        <button type="button" onClick={() => editor.chain().focus().clearNodes().unsetAllMarks().run()} className={btnClass()}>
          Tx
        </button>
      </div>
    </div>
  );
};

export default function RichTextEditor({ content, onChange }) {
  const editor = useEditor({
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      Highlight.configure({ multicolor: true }),
      FontFamily,
      Link.configure({ openOnClick: false }),
      Image,
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      CharacterCount,
      Subscript,
      Superscript,
      Blockquote,
      CodeBlock,
      TextAlign.configure({ types: ['heading', 'paragraph'] }),
      Placeholder.configure({
        placeholder: 'Start writing your article here...',
      }),
    ],
    content: content,
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    editorProps: {
      attributes: {
        class: 'prose prose-sm sm:prose lg:prose-lg xl:prose-2xl mx-auto focus:outline-none tiptap-editor',
      },
    },
    immediatelyRender: false,
  });

  return (
    <div className="flex flex-col border border-[#1f2937] rounded-md overflow-hidden bg-[#f1f5f9] min-h-[600px]">
      <MenuBar editor={editor} />
      
      {/* Editor Content Container mimicking MS Word page */}
      <div className="flex-grow p-4 sm:p-10 overflow-y-auto bg-[#f1f5f9]">
        <div className="bg-white min-h-[500px] max-w-[800px] mx-auto shadow-[0_0_0_1px_#e2e8f0] p-10 cursor-text tiptap-page text-[#0f172a]">
          <EditorContent editor={editor} />
        </div>
      </div>

      <style jsx global>{`
        .tiptap-page .tiptap {
          outline: none !important;
          min-height: 100%;
        }
        
        .tiptap-page .tiptap p.is-editor-empty:first-child::before {
          content: attr(data-placeholder);
          float: left;
          color: #94a3b8;
          pointer-events: none;
          height: 0;
          font-style: italic;
        }

        .tiptap-page .tiptap h1 {
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 16px;
          color: #0f172a;
        }
        .tiptap-page .tiptap h2 {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 12px;
          color: #0f172a;
        }
        .tiptap-page .tiptap h3 {
          font-size: 1.2rem;
          font-weight: 600;
          margin-bottom: 10px;
          color: #0f172a;
        }
        .tiptap-page .tiptap p {
          font-size: 1rem;
          line-height: 1.8;
          margin-bottom: 12px;
          color: #374151;
        }
        .tiptap-page .tiptap ul {
          list-style-type: disc;
          padding-left: 24px;
          margin-bottom: 12px;
          line-height: 1.8;
          color: #374151;
        }
        .tiptap-page .tiptap ol {
          list-style-type: decimal;
          padding-left: 24px;
          margin-bottom: 12px;
          line-height: 1.8;
          color: #374151;
        }
        .tiptap-page .tiptap blockquote {
          border-left: 4px solid #00e5ff;
          padding-left: 16px;
          color: #64748b;
          font-style: italic;
          margin-left: 0;
          margin-right: 0;
        }
        .tiptap-page .tiptap code {
          background: #f1f5f9;
          padding: 2px 6px;
          border-radius: 4px;
          font-family: monospace;
          color: #0f172a;
        }
        .tiptap-page .tiptap pre {
          background: #1e1e1e;
          color: #e2e8f0;
          padding: 20px;
          border-radius: 8px;
          overflow-x: auto;
        }
        .tiptap-page .tiptap pre code {
          background: transparent;
          color: inherit;
          padding: 0;
        }
        .tiptap-page .tiptap table {
          border-collapse: collapse;
          width: 100%;
          margin-bottom: 16px;
        }
        .tiptap-page .tiptap td, .tiptap-page .tiptap th {
          border: 1px solid #e2e8f0;
          padding: 8px 12px;
          text-align: left;
        }
        .tiptap-page .tiptap th {
          background: #f8fafc;
          font-weight: 600;
          color: #0f172a;
        }
        .tiptap-page .tiptap a {
          color: #00e5ff;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
