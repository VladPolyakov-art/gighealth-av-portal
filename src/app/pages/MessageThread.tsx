import { Link, useParams } from "react-router";
import { Archive, Paperclip, Pin } from "lucide-react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Textarea } from "../components/ui/textarea";
import { getMessageThread } from "../data/messaging";

export function MessageThread() {
  const { id } = useParams();
  const thread = getMessageThread(id);

  if (!thread) {
    return (
      <div className="p-6">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm text-gray-600">Message thread not found.</p>
            <Button variant="outline" className="mt-4" asChild>
              <Link to="/messaging">Back to Inbox</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-3xl font-bold text-gray-900">{thread.subject}</h1>
            {thread.unread && <Badge className="bg-blue-600 hover:bg-blue-700">New</Badge>}
            {thread.archived && <Badge variant="secondary">Archived</Badge>}
          </div>
          <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
            <Badge variant="outline">{thread.referenceType}</Badge>
            <span>{thread.referenceId}</span>
            <span>|</span>
            <span>{thread.professional}</span>
            <span>|</span>
            <span>{thread.participant}</span>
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
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Conversation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {thread.entries.map((entry) => (
            <div
              key={entry.id}
              className={`rounded-xl border p-4 ${
                entry.direction === "outbound"
                  ? "border-blue-200 bg-blue-50"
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
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Reply</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea placeholder="Type your message here..." rows={6} />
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
        </CardContent>
      </Card>
    </div>
  );
}
