import { describe, it, expect, vi, beforeEach } from "vitest"
import React from "react"
import { render, screen, fireEvent, waitFor } from "@testing-library/react"
import { ResumeUploader } from "@/components/resume/ResumeUploader"

describe("ResumeUploader Consent & Bypass Prevention", () => {
  let mockOnUploadSuccess

  beforeEach(() => {
    vi.clearAllMocks()
    mockOnUploadSuccess = vi.fn()
  })

  const createDummyFile = (name, size, type = "application/pdf") => {
    const file = new File(["dummy content"], name, { type })
    Object.defineProperty(file, "size", { value: size })
    return file
  }

  const simulateDrop = (dropzone, files) => {
    fireEvent.drop(dropzone, {
      dataTransfer: {
        files,
        items: files.map((file) => ({
          kind: "file",
          type: file.type,
          getAsFile: () => file,
        })),
        types: ["Files"],
      },
    })
  }

  it("1. User agrees and successfully selects a valid file", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    // Click dropzone to initiate browse
    fireEvent.click(dropzone)

    // Consent dialog must appear
    expect(screen.getByRole("dialog")).toBeInTheDocument()
    expect(screen.getByText("Before you upload your resume")).toBeInTheDocument()

    // Agree button should be disabled initially
    const agreeButton = screen.getByRole("button", { name: /agree & continue/i })
    expect(agreeButton).toBeDisabled()

    // Check consent box and submit
    const checkbox = screen.getByRole("checkbox")
    fireEvent.click(checkbox)
    expect(agreeButton).toBeEnabled()
    fireEvent.click(agreeButton)

    // Modal closes
    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    })

    // Simulate file selected from native picker
    const validFile = createDummyFile("resume.pdf", 1024 * 500)
    fireEvent.change(fileInput, { target: { files: [validFile] } })

    // Valid consented file should be submitted
    await waitFor(() => {
      expect(mockOnUploadSuccess).toHaveBeenCalledTimes(1)
    })
    expect(mockOnUploadSuccess).toHaveBeenCalledWith(validFile)
  })

  it("2. User agrees and cancels the native file picker", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    // Open consent modal via click
    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    })

    // User cancels the native file dialog (window focus returns with no files, cancel event on input)
    window.dispatchEvent(new Event("focus"))
    await new Promise((resolve) => setTimeout(resolve, 350))
    fireEvent(fileInput, new Event("cancel"))

    // No upload should have happened
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
  })

  it("3. User cancels the picker and subsequently drops a valid file", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    // User initiates click-browse, consents, then cancels picker
    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    await waitFor(() => {
      expect(screen.queryByRole("dialog")).not.toBeInTheDocument()
    })

    // User cancels the native file dialog (window gains focus with 0 files)
    window.dispatchEvent(new Event("focus"))
    await new Promise((resolve) => setTimeout(resolve, 350))
    fireEvent(fileInput, new Event("cancel"))

    // User now drops a valid file onto the dropzone
    const droppedFile = createDummyFile("dropped_resume.pdf", 1024 * 300)
    simulateDrop(dropzone, [droppedFile])

    // Drag-and-drop must NOT bypass consent: modal must open for the dropped file!
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
    expect(screen.getByText("Before you upload your resume")).toBeInTheDocument()

    // Consenting in the modal should now process the dropped file
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    await waitFor(() => {
      expect(mockOnUploadSuccess).toHaveBeenCalledTimes(1)
    })
    expect(mockOnUploadSuccess).toHaveBeenCalledWith(droppedFile)
  })

  it("4. User agrees and selects an oversized file", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    // Oversized file > 10MB (e.g. 15MB)
    const oversizedFile = createDummyFile("large.pdf", 15 * 1024 * 1024)
    fireEvent.change(fileInput, { target: { files: [oversizedFile] } })

    // Should display size error and not upload
    await waitFor(() => {
      expect(screen.getByText(/file is too large/i)).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
  })

  it("5. User agrees and selects an invalid file type", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    // Invalid file type (e.g. image/png)
    const invalidFile = createDummyFile("image.png", 1024 * 100, "image/png")
    fireEvent.change(fileInput, { target: { files: [invalidFile] } })

    // Should display invalid type error and not upload
    await waitFor(() => {
      expect(screen.getByText(/invalid file type/i)).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
  })

  it("6. A rejected file does not authorize the next upload", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    // 1st attempt: consent, but select invalid file
    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    const invalidFile = createDummyFile("bad.exe", 1024 * 100, "application/x-msdownload")
    fireEvent.change(fileInput, { target: { files: [invalidFile] } })

    await waitFor(() => {
      expect(screen.getByText(/invalid file type/i)).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()

    // 2nd attempt: dropping a valid file immediately after the rejection
    const validFile = createDummyFile("valid.pdf", 1024 * 200)
    simulateDrop(dropzone, [validFile])

    // Must NOT bypass: must open consent modal!
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
  })

  it("7. Drag-and-drop without consent still requires consent", async () => {
    render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })

    // Directly drop file onto dropzone without any prior interaction
    const droppedFile = createDummyFile("direct_drop.pdf", 1024 * 200)
    simulateDrop(dropzone, [droppedFile])

    // Must not upload directly; must display consent modal
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).not.toHaveBeenCalled()
    expect(screen.getByText("Before you upload your resume")).toBeInTheDocument()
  })

  it("8. Multiple consecutive upload attempts each follow the consent requirements", async () => {
    const { container } = render(<ResumeUploader onUploadSuccess={mockOnUploadSuccess} />)
    const dropzone = screen.getByRole("button", { name: /upload resume dropzone/i })
    const fileInput = container.querySelector('input[type="file"]')

    // Attempt 1: Upload via browse
    fireEvent.click(dropzone)
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    const file1 = createDummyFile("first.pdf", 1024 * 100)
    fireEvent.change(fileInput, { target: { files: [file1] } })

    await waitFor(() => {
      expect(mockOnUploadSuccess).toHaveBeenCalledTimes(1)
    })
    expect(mockOnUploadSuccess).toHaveBeenCalledWith(file1)

    // Attempt 2: Dropping another file must require consent again
    const file2 = createDummyFile("second.pdf", 1024 * 150)
    simulateDrop(dropzone, [file2])

    // Consent modal must be presented again
    await waitFor(() => {
      expect(screen.getByRole("dialog")).toBeInTheDocument()
    })
    expect(mockOnUploadSuccess).toHaveBeenCalledTimes(1) // Still 1

    // Agree to second upload
    fireEvent.click(screen.getByRole("checkbox"))
    fireEvent.click(screen.getByRole("button", { name: /agree & continue/i }))

    await waitFor(() => {
      expect(mockOnUploadSuccess).toHaveBeenCalledTimes(2)
    })
    expect(mockOnUploadSuccess).toHaveBeenCalledWith(file2)
  })
})
