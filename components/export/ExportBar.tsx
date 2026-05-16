"use client";

import * as React from "react";
import { Download, FileDown, FileText, ShieldAlert } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { exportMarkdownZip } from "@/lib/exportZip";
import { isExportReady } from "@/lib/schema";
import { useWorkspace } from "@/lib/state";

type Format = "markdown" | "pdf";

export function ExportBar() {
  const { state } = useWorkspace();
  const ready = isExportReady(state.project);
  const [pending, setPending] = React.useState<Format | null>(null);
  const [busy, setBusy] = React.useState(false);

  const runExport = async () => {
    if (!pending) return;
    if (pending === "markdown") {
      setBusy(true);
      try {
        const name = await exportMarkdownZip(state.project);
        toast.success(`Downloaded ${name}`);
      } catch {
        toast.error("Could not build the Markdown zip. Please try again.");
      } finally {
        setBusy(false);
        setPending(null);
      }
    } else {
      setPending(null);
      // Let the dialog close before opening the print dialog.
      setTimeout(() => window.print(), 150);
    }
  };

  return (
    <>
      <Card>
        <CardContent className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-medium">Export your case study</p>
            <p className="text-muted-foreground text-sm">
              {ready
                ? "Choose a format. Both use the same content you see in the preview."
                : "Add a project title and generate the draft to enable export."}
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              disabled={!ready}
              onClick={() => setPending("markdown")}
            >
              <FileText />
              Markdown zip
            </Button>
            <Button disabled={!ready} onClick={() => setPending("pdf")}>
              <FileDown />
              PDF
            </Button>
          </div>
        </CardContent>
      </Card>

      <Dialog
        open={pending !== null}
        onOpenChange={(open) => {
          if (!open && !busy) setPending(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>
              {pending === "pdf"
                ? "Export as PDF"
                : "Export as Markdown package"}
            </DialogTitle>
            <DialogDescription>
              {pending === "pdf"
                ? "Your browser's print dialog will open — choose “Save as PDF” as the destination for a print-ready document."
                : "Downloads a zip containing case-study.md and an assets/ folder of your screenshots."}
            </DialogDescription>
          </DialogHeader>

          <div className="bg-muted text-muted-foreground flex gap-3 rounded-md p-3 text-sm">
            <ShieldAlert className="text-foreground mt-0.5 size-4 shrink-0" />
            <p>
              Working on something confidential? Review your text and
              screenshots and redact client names, unreleased features, or
              sensitive metrics before you share the export.
            </p>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline" disabled={busy}>
                Cancel
              </Button>
            </DialogClose>
            <Button onClick={runExport} disabled={busy}>
              <Download />
              {busy
                ? "Preparing…"
                : pending === "pdf"
                  ? "Open print dialog"
                  : "Download zip"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
