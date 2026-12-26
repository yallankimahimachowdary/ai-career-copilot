import React, { useCallback, useState, useRef, useEffect } from "react"
import { useDropzone } from "react-dropzone"
import { UploadCloud, AlertCircle, Loader2, ShieldCheck } from "lucide-react"
import { Dialog, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

export function ResumeUploader({ onUploadSuccess, isUploading }) {
  const [dragError, setDragError] = useState(null)
  const [pendingFile, setPendingFile] = useState(null)
  const [isConsentOpen, setIsConsentOpen] = useState(false)
  const [isConsentChecked, setIsConsentChecked] = useState(false)

  const triggerRef = useRef(null)
  const checkboxRef = useRef(null)
  const dialogContainerRef = useRef(null)
  const consentGrantedRef = useRef(false)

  const handleCloseConsent = useCallback(() => {
    setIsConsentOpen(false)
    setPendingFile(null)
    setIsConsentChecked(false)
    consentGrantedRef.current = false
    // Return focus to upload trigger
    setTimeout(() => {
      triggerRef.current?.focus()
    }, 0)
  }, [])

  const handleFileDialogCancel = useCallback(() => {
    consentGrantedRef.current = false
  }, [])

  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles, event) => {
      // Capture whether consent was granted specifically for an active file-picker interaction
      const wasPickerConsent = consentGrantedRef.current
      // Always reset the consent flag immediately on any dropzone event (accepted, rejected, or drop)
      consentGrantedRef.current = false

      setDragError(null)

      if (rejectedFiles && rejectedFiles.length > 0) {
        const error = rejectedFiles[0].errors[0]
        if (error.code === "file-too-large") {
          setDragError("File is too large. Maximum size is 10 MB.")
        } else if (error.code === "file-invalid-type") {
          setDragError("Invalid file type. Please upload a PDF, DOCX, or TXT document.")
        } else {
          setDragError(error.message || "Failed to accept file.")
        }
        return
      }

      if (acceptedFiles && acceptedFiles.length > 0) {
        const file = acceptedFiles[0]
        const isDropEvent = event?.type === "drop" || Boolean(event?.dataTransfer)

        // Drag-and-drop must NEVER inherit consent from a file-picker flow.
        // Only a native file-picker change event with prior explicit consent can directly upload.
        if (!isDropEvent && wasPickerConsent) {
          if (onUploadSuccess) {
            onUploadSuccess(file)
          }
          return
        }

        // Dropped files or unconsented picker selections: hold in state and present consent modal
        setPendingFile(file)
        setIsConsentChecked(false)
        setIsConsentOpen(true)
      }
    },
    [onUploadSuccess]
  )

  const { getRootProps, getInputProps, isDragActive, open } = useDropzone({
    onDrop,
    onFileDialogCancel: handleFileDialogCancel,
    noClick: true,
    accept: {
      "application/pdf": [".pdf"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
      "text/plain": [".txt"],
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    disabled: isUploading,
  })

  const handleDropzoneClick = () => {
    if (isUploading) return
    consentGrantedRef.current = false
    setPendingFile(null)
    setIsConsentChecked(false)
    setIsConsentOpen(true)
  }

  const handleDropzoneKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault()
      handleDropzoneClick()
    }
  }

  const handleAgreeAndContinue = () => {
    if (!isConsentChecked) return
    setIsConsentOpen(false)

    if (pendingFile) {
      const fileToUpload = pendingFile
      setPendingFile(null)
      setIsConsentChecked(false)
      consentGrantedRef.current = false
      if (onUploadSuccess) {
        onUploadSuccess(fileToUpload)
      }
    } else {
      // User clicked upload trigger: mark consent granted for this selection and open OS picker
      consentGrantedRef.current = true
      setIsConsentChecked(false)
      open()
    }
  }

  // Auto-focus checkbox when dialog opens
  useEffect(() => {
    if (isConsentOpen) {
      const timer = setTimeout(() => {
        checkboxRef.current?.focus()
      }, 60)
      return () => clearTimeout(timer)
    }
  }, [isConsentOpen])

  // Focus trap inside the modal dialog
  const handleDialogKeyDown = (e) => {
    if (e.key === "Escape") {
      e.stopPropagation()
      handleCloseConsent()
      return
    }

    if (e.key === "Tab") {
      const focusableElements = dialogContainerRef.current?.querySelectorAll(
        'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
      if (!focusableElements || focusableElements.length === 0) return

      const firstElement = focusableElements[0]
      const lastElement = focusableElements[focusableElements.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault()
          lastElement.focus()
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault()
          firstElement.focus()
        }
      }
    }
  }

  return (
    <div className="space-y-3">
      <div
        {...getRootProps({
          onClick: handleDropzoneClick,
          onKeyDown: handleDropzoneKeyDown,
        })}
        ref={triggerRef}
        tabIndex={isUploading ? -1 : 0}
        role="button"
        aria-label="Upload resume dropzone"
        className={`relative flex flex-col items-center justify-center p-8 border-2 border-dashed rounded-2xl transition-all duration-200 cursor-pointer text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-link)] ${
          isDragActive
            ? "border-[var(--color-primary)] bg-[var(--color-surface-secondary)] scale-[1.01]"
            : "border-[var(--color-border)] hover:border-[var(--color-primary)] bg-[var(--color-surface-secondary)]/40 hover:bg-[var(--color-surface-secondary)]"
        } ${isUploading ? "pointer-events-none opacity-80" : ""}`}
      >
        <input {...getInputProps({ onCancel: handleFileDialogCancel })} />

        {isUploading ? (
          <div className="flex flex-col items-center space-y-3">
            <div className="relative">
              <div className="h-14 w-14 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center shadow-xs">
                <Loader2 className="h-7 w-7 text-[var(--color-primary)] animate-spin" />
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">Extracting & Vectorizing Resume...</p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">
                Running Parser Agent (Rule-Based + Entity NLP) & embedding generation
              </p>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center space-y-3">
            <div className="h-12 w-12 rounded-full bg-[var(--color-surface)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-primary)] shadow-xs">
              <UploadCloud className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                {isDragActive ? "Drop the resume here..." : "Drag & drop your resume, or browse"}
              </p>
              <p className="text-xs text-[var(--color-text-secondary)] mt-1">Supports PDF, DOCX, TXT up to 10 MB</p>
            </div>
          </div>
        )}
      </div>

      {dragError && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-[var(--color-surface)] border border-[var(--color-error)] text-xs text-[var(--color-error)] shadow-xs">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{dragError}</span>
        </div>
      )}

      {/* Mandatory Explicit Consent Dialog */}
      <Dialog
        open={isConsentOpen}
        onOpenChange={(openState) => {
          if (!openState) handleCloseConsent()
        }}
        className="max-w-2xl"
        id="resume-consent-dialog"
        aria-labelledby="resume-consent-title"
      >
        <div
          ref={dialogContainerRef}
          onKeyDown={handleDialogKeyDown}
          className="space-y-5"
        >
          <DialogHeader>
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-[var(--color-surface-secondary)] text-[var(--color-primary)] shrink-0 border border-[var(--color-border)]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <DialogTitle id="resume-consent-title" className="text-lg sm:text-xl font-bold text-[var(--color-text-primary)]">
                Before you upload your resume
              </DialogTitle>
            </div>
          </DialogHeader>

          <div className="space-y-4 text-xs sm:text-sm text-[var(--color-text-secondary)] leading-relaxed">
            <p className="font-medium text-[var(--color-text-primary)]">
              To analyse your resume, AI Career Copilot will:
            </p>

            <ul className="space-y-2.5 list-disc list-outside pl-5">
              <li>
                Read the content of the file you upload, including personal details such as your name, contact details, education, skills and experience.
              </li>
              <li>
                Extract a structured profile from it on this system, using rule-based parsing.
              </li>
              <li>
                Store your resume text and the extracted profile in this application's database so you can come back to it.
              </li>
              <li>
                Use your profile to match jobs, explain scores, suggest skill gaps and prepare interview practice.
              </li>
              <li>
                Send information from your resume, such as skills, education, experience and projects, and in some cases text from the resume, to Google's Gemini API (an external AI service) to generate explanations, coaching and chat answers.
              </li>
              <li>
                Only upload your own resume, or one you have permission to use.
              </li>
            </ul>

            {/* Note */}
            <div className="p-3.5 rounded-xl bg-[var(--color-surface-secondary)] border border-[var(--color-border)] text-xs text-[var(--color-text-primary)]">
              You can decline. Nothing is uploaded unless you agree.
            </div>

            {/* Consent Checkbox with generous >= 44x44px click target */}
            <label className="flex items-center gap-3 p-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-secondary)]/50 hover:bg-[var(--color-surface-secondary)] transition-colors cursor-pointer select-none min-h-[48px]">
              <input
                ref={checkboxRef}
                type="checkbox"
                checked={isConsentChecked}
                onChange={(e) => setIsConsentChecked(e.target.checked)}
                className="h-5 w-5 rounded border-[var(--color-border-strong)] text-[var(--color-primary)] focus:ring-[var(--color-link)] cursor-pointer shrink-0"
              />
              <span className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)]">
                I have read this and I consent to my resume being processed as described.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--color-border)]">
            <Button
              type="button"
              variant="ghost"
              onClick={handleCloseConsent}
              className="text-xs sm:text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="button"
              disabled={!isConsentChecked}
              onClick={handleAgreeAndContinue}
              className="text-xs sm:text-sm font-semibold bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] text-[var(--color-text-inverse)] disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer shadow-xs"
            >
              Agree & continue
            </Button>
          </div>
        </div>
      </Dialog>
    </div>
  )
}

export default ResumeUploader
