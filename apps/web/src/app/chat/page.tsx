'use client';

import React, { useState } from 'react';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import {
  Paperclip,
  Send,
  FileText,
  File,
  Image as ImageIcon,
  Video,
  Music,
  CheckCheck,
  Lock,
  X,
} from 'lucide-react';

export default function DepartmentChatPage() {
  const { chatMessages, sendChatMessage, currentRole } = useRole();
  const [inputText, setInputText] = useState('');
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [selectedFile, setSelectedFile] = useState<{
    fileName: string;
    fileType: 'pdf' | 'pptx' | 'doc' | 'jpg' | 'mp4' | 'mp3';
    fileUrl: string;
  } | null>(null);

  const isFaculty = currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN || currentRole === UserRole.SUPER_ADMIN;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() && !selectedFile) return;

    sendChatMessage(inputText, selectedFile || undefined);
    setInputText('');
    setSelectedFile(null);
    setShowAttachmentMenu(false);
  };

  const handleFileAttach = (type: 'pdf' | 'pptx' | 'doc' | 'jpg' | 'mp4' | 'mp3') => {
    const names = {
      pdf: 'CS501_Syllabus_Unit3.pdf',
      pptx: 'Database_Triggers_Lecture.pptx',
      doc: 'Lab_Report_Template.doc',
      jpg: 'Classroom_Diagram.jpg',
      mp4: 'Lecture_Recording_02.mp4',
      mp3: 'Audio_Summary.mp3',
    };
    setSelectedFile({
      fileName: names[type],
      fileType: type,
      fileUrl: '#',
    });
    setShowAttachmentMenu(false);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-4 pb-20">
      {/* Clean iOS WhatsApp Header (Removed AI-vibe green box) */}
      <div className="rounded-[24px] bg-white border border-gray-100 p-4 shadow-sm flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-red-50 text-[#C8102E] font-extrabold text-sm font-mono border border-red-100 shadow-xs">
            CS&D
          </div>
          <div>
            <h1 className="text-base font-extrabold text-gray-900 font-display">
              CS&D 3rd Year Official Broadcast
            </h1>
            <p className="text-xs text-gray-500 font-medium">
              120 Members • Dr. Archana Sharma, Prof. Kulkarni
            </p>
          </div>
        </div>

        <span className="text-[10px] font-bold bg-red-50 text-[#C8102E] border border-red-100 px-3 py-1 rounded-full uppercase tracking-wider">
          OFFICIAL CHANNEL
        </span>
      </div>

      {/* Messages Scroll Area */}
      <div className="rounded-[28px] bg-white p-4 border border-gray-100 min-h-[420px] max-h-[520px] overflow-y-auto space-y-3 shadow-xs">
        {chatMessages.map((msg) => {
          const isSenderFaculty = msg.senderRole === 'FACULTY' || msg.senderRole === 'DEPT_ADMIN' || msg.senderRole === 'SUPER_ADMIN';

          return (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] rounded-2xl p-3.5 space-y-1.5 shadow-xs ${
                isSenderFaculty
                  ? 'bg-red-50/50 border border-red-100 self-start text-gray-900'
                  : 'bg-gray-50 border border-gray-200 self-end ml-auto text-gray-900'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] gap-2">
                <span className={`font-bold ${isSenderFaculty ? 'text-[#C8102E]' : 'text-gray-900'}`}>
                  {msg.senderName}
                </span>
                <span className="text-[9px] text-gray-400 font-medium">{msg.timestamp}</span>
              </div>

              <p className="text-xs leading-relaxed font-medium text-gray-800">{msg.text}</p>

              {/* Attachment Box */}
              {msg.attachment && (
                <div className="flex items-center space-x-2 rounded-xl bg-white p-2.5 border border-gray-200 text-xs shadow-2xs">
                  {msg.attachment.fileType === 'pdf' && <FileText className="h-5 w-5 text-red-600 shrink-0" />}
                  {msg.attachment.fileType === 'pptx' && <File className="h-5 w-5 text-amber-600 shrink-0" />}
                  {msg.attachment.fileType === 'jpg' && <ImageIcon className="h-5 w-5 text-blue-600 shrink-0" />}
                  {msg.attachment.fileType === 'mp4' && <Video className="h-5 w-5 text-purple-600 shrink-0" />}
                  {msg.attachment.fileType === 'mp3' && <Music className="h-5 w-5 text-emerald-600 shrink-0" />}
                  <div className="flex-1 overflow-hidden">
                    <p className="font-bold text-gray-900 truncate">{msg.attachment.fileName}</p>
                    <p className="text-[9px] text-gray-400 uppercase font-mono">{msg.attachment.fileType} Document</p>
                  </div>
                </div>
              )}

              <div className="flex justify-end">
                <CheckCheck className="h-3.5 w-3.5 text-sky-500" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected File Badge */}
      {selectedFile && (
        <div className="rounded-xl bg-red-50 border border-red-200 p-2.5 text-xs text-red-900 font-bold flex items-center justify-between shadow-xs">
          <span>Attached: {selectedFile.fileName} ({selectedFile.fileType.toUpperCase()})</span>
          <button onClick={() => setSelectedFile(null)} className="text-gray-400 hover:text-gray-900">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Attachment Options Drawer */}
      {showAttachmentMenu && (
        <div className="rounded-2xl bg-white border border-gray-200 p-3 shadow-lg grid grid-cols-4 gap-2 text-center text-xs">
          <button onClick={() => handleFileAttach('pdf')} className="p-2 rounded-xl bg-red-50 hover:bg-red-100 text-red-800 font-bold flex flex-col items-center">
            <FileText className="h-5 w-5 mb-1 text-red-600" /> PDF Document
          </button>
          <button onClick={() => handleFileAttach('pptx')} className="p-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 font-bold flex flex-col items-center">
            <File className="h-5 w-5 mb-1 text-amber-600" /> PPTX Slides
          </button>
          <button onClick={() => handleFileAttach('jpg')} className="p-2 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-800 font-bold flex flex-col items-center">
            <ImageIcon className="h-5 w-5 mb-1 text-blue-600" /> Photo / JPG
          </button>
          <button onClick={() => handleFileAttach('mp4')} className="p-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold flex flex-col items-center">
            <Video className="h-5 w-5 mb-1 text-purple-600" /> MP4 Video
          </button>
        </div>
      )}

      {/* Input Bar or Read-Only Banner for Students */}
      {isFaculty ? (
        /* Faculty WhatsApp-Style Input Box */
        <form onSubmit={handleSend} className="flex items-center space-x-2">
          <div className="flex-1 relative flex items-center">
            <button
              type="button"
              onClick={() => setShowAttachmentMenu((prev) => !prev)}
              className="absolute left-3 text-gray-400 hover:text-gray-700 p-1"
              title="Attach File"
            >
              <Paperclip className="h-5 w-5" />
            </button>

            <input
              type="text"
              placeholder="Type announcement..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-white pl-11 pr-4 py-3 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:outline-none shadow-xs"
            />
          </div>

          <button
            type="submit"
            className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#C8102E] text-white shadow-sm hover:bg-red-700 transition-colors shrink-0"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      ) : (
        /* Student Read-Only Channel Indicator */
        <div className="rounded-2xl bg-gray-100 border border-gray-200 p-3.5 text-center text-xs text-gray-600 font-medium flex items-center justify-center space-x-2 shadow-xs">
          <Lock className="h-4 w-4 text-gray-400" />
          <span>Only Faculty and Department Admins can send messages in this official broadcast channel.</span>
        </div>
      )}
    </div>
  );
}
