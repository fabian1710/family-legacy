import { AudioRecorder } from "@/components/recorder/AudioRecorder";

export default function RecordPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">New Session</h2>
      </div>
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <div className="text-center mb-8 max-w-lg">
          <h3 className="text-xl font-semibold mb-2">Topic Suggestion</h3>
          <p className="text-muted-foreground">
            "Tell me about your first job. What did you learn from it?"
          </p>
        </div>
        <AudioRecorder />
      </div>
    </div>
  );
}
