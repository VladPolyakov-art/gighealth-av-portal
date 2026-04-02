import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { Archive, Paperclip, Pin, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Textarea } from "../components/ui/textarea";
import { messageThreads } from "../data/messaging";

export function MessageInbox() {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedThreadId, setSelectedThreadId] = useState(messageThreads[0]?.id ?? "");

  const filteredMessages = useMemo(() => {
    return messageThreads.filter((thread) => {
      const matchesSearch =
        thread.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
        thread.professional.toLowerCase().includes(searchTerm.toLowerCase()) ||
        thread.referenceId.toLowerCase().includes(searchTerm.toLowerCase()) ||
        thread.participant.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesTab =
        activeTab === "all" ||
        (activeTab === "unread" && thread.unread) ||
        (activeTab === "archived" && thread.archived);

      return matchesSearch && matchesTab;
    });
  }, [activeTab, searchTerm]);

  useEffect(() => {
    if (filteredMessages.length === 0) {
      return;
    }

    const hasSelectedThread = filteredMessages.some((thread) => thread.id === selectedThreadId);

    if (!hasSelectedThread) {
      setSelectedThreadId(filteredMessages[0].id);
    }
  }, [filteredMessages, selectedThreadId]);

  const unreadCount = messageThreads.filter((thread) => thread.unread).length;
  const archivedCount = messageThreads.filter((thread) => thread.archived).length;
  const selectedThread =
    filteredMessages.find((thread) => thread.id === selectedThreadId) ?? filteredMessages[0];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Message Inbox</h1>
        <p className="mt-1 text-gray-600">
          Inbox of vendor conversations linked to jobs and submissions, sorted by the
          most recent activity.
        </p>
      </div>

      <Card className="overflow-hidden">
        <div className="grid min-h-[780px] xl:grid-cols-[360px_minmax(0,1fr)]">
          <div className="border-b border-slate-200 xl:border-b-0 xl:border-r">
            <CardHeader className="space-y-4">
              <div className="flex flex-col gap-4">
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="all">
                      All
                      <Badge variant="secondary" className="ml-2">
                        {messageThreads.length}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="unread">
                      Unread
                      <Badge variant="secondary" className="ml-2">
                        {unreadCount}
                      </Badge>
                    </TabsTrigger>
                    <TabsTrigger value="archived">
                      Archived
                      <Badge variant="secondary" className="ml-2">
                        {archivedCount}
                      </Badge>
                    </TabsTrigger>
                  </TabsList>
                </Tabs>

                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                  <Input
                    placeholder="Search messages..."
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {filteredMessages.map((thread) => {
                const isSelected = selectedThread?.id === thread.id;

                return (
                  <button
                    key={thread.id}
                    type="button"
                    onClick={() => setSelectedThreadId(thread.id)}
                    className={`block w-full rounded-xl border p-4 text-left transition-colors ${
                      isSelected
                        ? "border-blue-300 bg-blue-50 shadow-sm"
                        : thread.unread
                          ? "border-blue-200 bg-blue-50/60 hover:bg-blue-50"
                          : "border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            {thread.unread && <div className="h-2 w-2 rounded-full bg-blue-600" />}
                            <Badge variant="outline">{thread.referenceType}</Badge>
                            <span className="text-xs font-mono text-gray-600">
                              {thread.referenceId}
                            </span>
                            {thread.archived && (
                              <Badge variant="secondary">
                                <Archive className="mr-1 h-3 w-3" />
                                Archived
                              </Badge>
                            )}
                          </div>
                          <div className="min-w-0">
                            <h3 className="truncate text-base font-semibold text-gray-900">
                              {thread.subject}
                            </h3>
                            <p className="mt-1 truncate text-sm text-gray-600">
                              {thread.professional} | {thread.participant}
                            </p>
                          </div>
                        </div>
                        <div className="shrink-0 text-xs text-gray-500">{thread.timestamp}</div>
                      </div>
                      <p className="line-clamp-2 text-sm text-gray-600">{thread.lastMessage}</p>
                    </div>
                  </button>
                );
              })}

              {filteredMessages.length === 0 && (
                <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center text-sm text-gray-500">
                  No threads match the current filters.
                </div>
              )}
            </CardContent>
          </div>

          <div className="flex min-h-[780px] flex-col bg-slate-50/40">
            {selectedThread ? (
              <>
                <div className="border-b border-slate-200 bg-white px-6 py-5">
                  <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-2xl font-bold text-gray-900">
                          {selectedThread.subject}
                        </h2>
                        {selectedThread.unread && (
                          <Badge className="bg-blue-600 hover:bg-blue-700">New</Badge>
                        )}
                        {selectedThread.archived && <Badge variant="secondary">Archived</Badge>}
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                        <Badge variant="outline">{selectedThread.referenceType}</Badge>
                        <span>{selectedThread.referenceId}</span>
                        <span>|</span>
                        <span>{selectedThread.professional}</span>
                        <span>|</span>
                        <span>{selectedThread.participant}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Button variant="outline" size="sm">
                        <Pin className="mr-2 h-4 w-4" />
                        Pin Thread
                      </Button>
                      <Button variant="outline" size="sm">
                        <Archive className="mr-2 h-4 w-4" />
                        Archive
                      </Button>
                      <Button variant="outline" size="sm" asChild>
                        <Link to={`/messaging/${selectedThread.id}`}>Open Full Screen</Link>
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex-1 space-y-4 overflow-y-auto p-6">
                  {selectedThread.entries.map((entry) => (
                    <div
                      key={entry.id}
                      className={`max-w-3xl rounded-xl border p-4 ${
                        entry.direction === "outbound"
                          ? "ml-auto border-blue-200 bg-blue-50"
                          : "border-slate-200 bg-white"
                      }`}
                    >
                      <div className="flex flex-col gap-2 xl:flex-row xl:items-center xl:justify-between">
                        <div className="font-medium text-slate-900">{entry.sender}</div>
                        <div className="text-sm text-gray-500">{entry.sentAt}</div>
                      </div>
                      <p className="mt-3 text-sm leading-6 text-slate-700">{entry.body}</p>
                      {entry.attachmentName && (
                        <div className="mt-4 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
                          <Paperclip className="h-4 w-4" />
                          {entry.attachmentName}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                <div className="border-t border-slate-200 bg-white p-6">
                  <div className="space-y-4">
                    <Textarea placeholder="Type your message here..." rows={5} />
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <Button variant="outline">
                        <Paperclip className="mr-2 h-4 w-4" />
                        Add Attachment
                      </Button>
                      <div className="flex gap-3">
                        <Button variant="outline">Save Draft</Button>
                        <Button>Send Reply</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center p-10 text-center text-sm text-gray-500">
                No threads match the current filters.
              </div>
            )}
          </div>
        </div>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Inbox Guidance</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-medium text-slate-900">Thread Context</p>
            <p className="mt-2 text-sm text-slate-600">
              Every conversation is tied to a specific job or submission for traceable
              vendor communication.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-medium text-slate-900">Unread State</p>
            <p className="mt-2 text-sm text-slate-600">
              New inbound messages remain highlighted until the recruiter opens the
              thread.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <p className="font-medium text-slate-900">Attachments</p>
            <p className="mt-2 text-sm text-slate-600">
              File sharing happens inside the thread so compliance notes and offer
              documents stay attached to the conversation.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
