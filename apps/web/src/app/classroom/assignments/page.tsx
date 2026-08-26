'use client';

import React, { useState } from 'react';
import { useRole } from '@/context/RoleContext';
import { UserRole } from '@met/types';
import {
  BookOpen,
  Plus,
  Calendar,
  FileText,
  Upload,
  MessageSquare,
  CheckCircle2,
  Send,
  User,
} from 'lucide-react';

export default function ClassroomAssignmentsPage() {
  const {
    currentRole,
    assignments,
    createAssignment,
    submitAssignment,
    addAssignmentComment,
  } = useRole();

  const isFaculty = currentRole === UserRole.FACULTY || currentRole === UserRole.DEPT_ADMIN;

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newSubject, setNewSubject] = useState('Database Systems (CS501)');
  const [newDueDate, setNewDueDate] = useState('Sep 05, 2026 • 11:59 PM');
  const [newMaxMarks, setNewMaxMarks] = useState(50);
  const [newInstructions, setNewInstructions] = useState('');

  const [activeAssnId, setActiveAssnId] = useState<string>(assignments[0]?.id || '');
  const [subText, setSubText] = useState('');
  const [subFile, setSubFile] = useState('RohanPatil_CS084_Solution.pdf');
  const [commentText, setCommentText] = useState('');

  const activeAssn = assignments.find((a) => a.id === activeAssnId) || assignments[0];

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    createAssignment({
      subject: newSubject,
      title: newTitle,
      dueDate: newDueDate,
      maxMarks: newMaxMarks,
      instructions: newInstructions,
      facultyName: 'Dr. Archana Sharma',
    });

    setNewTitle('');
    setNewInstructions('');
    setShowCreateModal(false);
  };

  const handleSubmitSolution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subText.trim()) return;

    submitAssignment(activeAssn.id, subText, subFile);
    setSubText('');
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    addAssignmentComment(activeAssn.id, commentText);
    setCommentText('');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[28px] bg-gradient-to-br from-purple-50 via-indigo-50 to-purple-100 p-6 border border-purple-100/60 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="space-y-1">
            <span className="rounded-full bg-purple-200/80 px-2.5 py-0.5 text-[10px] font-bold text-purple-900">
              GOOGLE CLASSROOM HUB
            </span>
            <h1 className="text-xl font-extrabold text-gray-900 font-display">
              Course Assignments & Submissions
            </h1>
            <p className="text-xs text-gray-600 font-medium">
              Post Subject Assignments, Solution Uploads, & Private Discussion Threads
            </p>
          </div>

          {isFaculty && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="flex items-center space-x-2 rounded-2xl bg-[#C8102E] px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 transition-colors shadow-sm shrink-0"
            >
              <Plus className="h-4 w-4" />
              <span>Create New Assignment</span>
            </button>
          )}
        </div>
      </div>

      {/* Assignment Creation Drawer */}
      {showCreateModal && (
        <div className="rounded-[24px] bg-white p-5 border border-purple-200 shadow-md space-y-4">
          <h2 className="text-base font-bold text-gray-900 font-display">
            Faculty Assignment Creator
          </h2>
          <form onSubmit={handleCreate} className="space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="font-bold text-gray-700">Subject</label>
                <input
                  type="text"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 mt-1 font-semibold"
                />
              </div>
              <div>
                <label className="font-bold text-gray-700">Due Date</label>
                <input
                  type="text"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  className="w-full rounded-xl border border-gray-200 p-2.5 mt-1 font-semibold"
                />
              </div>
            </div>

            <div>
              <label className="font-bold text-gray-700">Assignment Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Lab 4: PL/SQL Triggers & Stored Procedures"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full rounded-xl border border-gray-200 p-2.5 mt-1 font-semibold"
              />
            </div>

            <div>
              <label className="font-bold text-gray-700">Instructions & Question Guidelines</label>
              <textarea
                rows={3}
                placeholder="Write detailed instructions..."
                value={newInstructions}
                onChange={(e) => setNewInstructions(e.target.value)}
                className="w-full rounded-xl border border-gray-200 p-2.5 mt-1 font-semibold"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-2">
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="rounded-xl bg-gray-100 px-4 py-2 text-gray-600 font-bold"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#C8102E] px-5 py-2 text-white font-bold"
              >
                Post Assignment
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Main Grid: Assignment List & Active Drawer */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Assignment List */}
        <div className="space-y-3">
          <h2 className="text-sm font-bold text-gray-900 font-display">Course Assignments</h2>
          <div className="space-y-2.5">
            {assignments.map((assn) => (
              <button
                key={assn.id}
                onClick={() => setActiveAssnId(assn.id)}
                className={`w-full text-left rounded-[24px] border p-4 transition-all ${
                  activeAssn.id === assn.id
                    ? 'border-[#C8102E] bg-red-50/40 ring-2 ring-[#C8102E]/20 shadow-sm'
                    : 'border-gray-100 bg-white hover:bg-gray-50'
                }`}
              >
                <span className="text-[10px] font-bold text-purple-800 bg-purple-100 px-2 py-0.5 rounded-full">
                  {assn.subject}
                </span>
                <h3 className="text-xs font-bold text-gray-900 mt-1.5 line-clamp-2">
                  {assn.title}
                </h3>
                <p className="text-[10px] text-gray-400 mt-1">Due: {assn.dueDate}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Selected Assignment Details & Submission */}
        {activeAssn && (
          <div className="lg:col-span-2 space-y-5">
            <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-purple-700">{activeAssn.subject}</span>
                <h2 className="text-lg font-extrabold text-gray-900 font-display">
                  {activeAssn.title}
                </h2>
                <div className="flex items-center space-x-3 text-xs text-gray-500 pt-1">
                  <span>Instructor: <strong className="text-gray-900">{activeAssn.facultyName}</strong></span>
                  <span>•</span>
                  <span>Due: <strong className="text-red-700">{activeAssn.dueDate}</strong></span>
                  <span>•</span>
                  <span>Max Marks: <strong className="text-gray-900">{activeAssn.maxMarks}</strong></span>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 text-xs text-gray-700 space-y-2 leading-relaxed">
                <p className="font-bold text-gray-900">Instructions:</p>
                <p>{activeAssn.instructions}</p>
              </div>

              {/* Student Submission Card */}
              <div className="space-y-3 pt-3 border-t border-gray-100">
                <h3 className="text-xs font-bold text-gray-900 font-display">Your Work / Solution Submission</h3>

                {activeAssn.submissions.length > 0 ? (
                  <div className="space-y-2">
                    {activeAssn.submissions.map((sub) => (
                      <div key={sub.id} className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 space-y-1 text-xs">
                        <div className="flex items-center justify-between font-bold text-emerald-900">
                          <span className="flex items-center"><CheckCircle2 className="h-4 w-4 mr-1.5 text-emerald-600" /> Submitted by {sub.studentName}</span>
                          <span className="text-[10px] text-emerald-700">{sub.submittedAt}</span>
                        </div>
                        <p className="text-gray-700 mt-1 font-medium">{sub.submissionText}</p>
                        <p className="text-[11px] font-mono font-bold text-emerald-800 bg-white p-2 rounded-xl border border-emerald-200 mt-2">
                          Attached: {sub.fileName}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <form onSubmit={handleSubmitSolution} className="space-y-3 text-xs">
                    <div>
                      <label className="font-bold text-gray-700">Solution Description / Comments</label>
                      <textarea
                        rows={2}
                        required
                        placeholder="Write brief description of your completed work..."
                        value={subText}
                        onChange={(e) => setSubText(e.target.value)}
                        className="w-full rounded-2xl border border-gray-200 p-3 mt-1 font-semibold"
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500 font-mono font-bold">Attached: {subFile}</span>
                      <button
                        type="submit"
                        className="rounded-2xl bg-[#C8102E] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-red-700"
                      >
                        Hand In Assignment
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Discussion Comments Thread */}
            <div className="rounded-[24px] bg-white p-5 border border-gray-100 shadow-sm space-y-4">
              <h3 className="text-xs font-bold text-gray-900 font-display">Class Comments & Q&A</h3>

              <div className="space-y-2 text-xs">
                {activeAssn.comments.map((c) => (
                  <div key={c.id} className="rounded-xl bg-gray-50 p-3 border border-gray-100 space-y-1">
                    <div className="flex items-center justify-between text-[10px]">
                      <span className="font-bold text-gray-900">{c.authorName}</span>
                      <span className="text-gray-400">{c.timestamp}</span>
                    </div>
                    <p className="text-gray-700 font-medium">{c.text}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddComment} className="flex items-center space-x-2 pt-2">
                <input
                  type="text"
                  placeholder="Add a class comment..."
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  className="flex-1 rounded-2xl border border-gray-200 bg-gray-50 px-4 py-2.5 text-xs font-semibold text-gray-900 focus:border-[#C8102E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#C8102E] text-white shadow-xs"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
