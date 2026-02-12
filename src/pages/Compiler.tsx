import { useState, useCallback } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Play, RotateCcw, Copy, Check, Loader2, Terminal, Code2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const DEFAULT_CODE = `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello, Java Mastery!");
        
        // Try writing your Java code here
        int[] numbers = {1, 2, 3, 4, 5};
        int sum = 0;
        for (int num : numbers) {
            sum += num;
        }
        System.out.println("Sum: " + sum);
    }
}`;

const Compiler = () => {
  const [code, setCode] = useState(DEFAULT_CODE);
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  const [executionTime, setExecutionTime] = useState<string | null>(null);
  const { toast } = useToast();

  const runCode = useCallback(async () => {
    setIsRunning(true);
    setOutput("");
    setExecutionTime(null);
    const start = performance.now();

    try {
      const response = await fetch("https://emkc.org/api/v2/piston/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: "java",
          version: "15.0.2",
          files: [{ name: "Main.java", content: code }],
          stdin: input,
        }),
      });

      if (!response.ok) throw new Error("Compilation service unavailable");

      const data = await response.json();
      const elapsed = ((performance.now() - start) / 1000).toFixed(2);
      setExecutionTime(elapsed);

      if (data.compile && data.compile.stderr) {
        setOutput(`Compilation Error:\n${data.compile.stderr}`);
      } else if (data.run) {
        const result = data.run.stderr
          ? `${data.run.output || ""}${data.run.stderr}`
          : data.run.output || "No output";
        setOutput(result);
      }
    } catch {
      setOutput("Error: Could not connect to the compilation service. Please try again.");
      toast({
        title: "Execution Failed",
        description: "Could not connect to the compiler service.",
        variant: "destructive",
      });
    } finally {
      setIsRunning(false);
    }
  }, [code, input, toast]);

  const resetCode = () => {
    setCode(DEFAULT_CODE);
    setOutput("");
    setInput("");
    setExecutionTime(null);
  };

  const copyCode = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      const target = e.target as HTMLTextAreaElement;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      setCode(code.substring(0, start) + "    " + code.substring(end));
      setTimeout(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      }, 0);
    }
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      runCode();
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 container max-w-7xl py-6 space-y-4">
        {/* Toolbar */}
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2">
              <Code2 className="h-5 w-5 text-primary" />
              <h1 className="text-xl font-bold">Java Compiler</h1>
            </div>
            <Badge variant="secondary" className="font-mono text-xs">
              Java 15
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={copyCode}>
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              {copied ? "Copied" : "Copy"}
            </Button>
            <Button variant="outline" size="sm" onClick={resetCode}>
              <RotateCcw className="h-4 w-4" />
              Reset
            </Button>
            <Button size="sm" onClick={runCode} disabled={isRunning} className="gap-2 min-w-[100px]">
              {isRunning ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Running...
                </>
              ) : (
                <>
                  <Play className="h-4 w-4" />
                  Run
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Editor & Output */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 flex-1">
          {/* Code Editor */}
          <Card className="flex flex-col overflow-hidden">
            <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/30">
              <span className="text-sm font-medium flex items-center gap-2">
                <Code2 className="h-4 w-4 text-primary" />
                Main.java
              </span>
              <span className="text-xs text-muted-foreground">Ctrl+Enter to run</span>
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 min-h-[400px] lg:min-h-[500px] w-full resize-none bg-background p-4 font-mono text-sm leading-relaxed focus:outline-none"
              spellCheck={false}
              placeholder="Write your Java code here..."
            />
          </Card>

          {/* Output Panel */}
          <div className="flex flex-col gap-4">
            {/* Stdin */}
            <Card className="overflow-hidden">
              <div className="px-4 py-2 border-b bg-muted/30">
                <span className="text-sm font-medium flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-muted-foreground" />
                  Input (stdin)
                </span>
              </div>
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="w-full resize-none bg-background p-4 font-mono text-sm leading-relaxed focus:outline-none min-h-[80px]"
                placeholder="Enter input for your program..."
                spellCheck={false}
              />
            </Card>

            {/* Output */}
            <Card className="flex-1 overflow-hidden flex flex-col">
              <div className="flex items-center justify-between px-4 py-2 border-b bg-muted/30">
                <span className="text-sm font-medium flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-primary" />
                  Output
                </span>
                {executionTime && (
                  <Badge variant="outline" className="text-xs font-mono">
                    {executionTime}s
                  </Badge>
                )}
              </div>
              <pre className="flex-1 min-h-[300px] lg:min-h-[380px] p-4 font-mono text-sm whitespace-pre-wrap overflow-auto bg-background text-foreground">
                {isRunning ? (
                  <span className="text-muted-foreground flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Compiling and running...
                  </span>
                ) : output ? (
                  output
                ) : (
                  <span className="text-muted-foreground">
                    Click "Run" or press Ctrl+Enter to execute your code.
                  </span>
                )}
              </pre>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Compiler;
