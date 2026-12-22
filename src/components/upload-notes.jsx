import { Upload } from 'lucide-react';

import Header from "./header";
import Footer from "./footer";
import { useRef, useState } from "react";

const resourceTypes = [
    "Lecture Notes",
    "Past Papers",
    "Slides",
    "Study Guide",
];

const departments = [
    "Computer Science",
    "Software Engineering",
    "Electrical Engineering",
    "Business Administration",
    "Medical / MBBS",
    "Mathematics",
];

const universities = [
    "NUST — National University of Sciences & Technology",
    "FAST-NUCES",
    "LUMS — Lahore University of Management Sciences",
    "UET Lahore",
    "COMSATS University Islamabad",
    "University of the Punjab",
    "IBA Karachi",
    "GIKI — Ghulam Ishaq Khan Institute",
    "Quaid-i-Azam University",
    "NED University of Engineering & Technology",
];

const semesters = Array.from(
    { length: 8 },
    (_, i) => `Semester ${i + 1}`
);

export default function UploadNotes() {
    const fileInput = useRef(null);

    const [resourceType, setResourceType] = useState("Lecture Notes");
    const [file, setFile] = useState(null);
    const [message, setMessage] = useState("");
    const [dragging, setDragging] = useState(false);

    const [formData, setFormData] = useState({
        title: "",
        university: "",
        department: "Computer Science",
        semester: "Semester 1",
        course: "",
    });

    const updateField = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleFile = (selectedFile) => {
        if (!selectedFile) return;

        const allowedTypes = [
            "application/pdf",
            // "application/vnd.openxmlformats-officedocument.presentationml.presentation",
            // "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        ];

        if (!allowedTypes.includes(selectedFile.type)) {
            setMessage("Please upload a PDF file.");
            return;
        }

        if (selectedFile.size > 10 * 1024 * 1024) {
            setMessage("File size must not exceed 10 MB.");
            return;
        }

        setMessage("");
        setFile(selectedFile);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!file) {
            setMessage("Please attach your notes before publishing.");
            return;
        }

        setMessage("Your notes are ready to be uploaded!");
        window.scrollTo({ top: 0, behavior: "smooth" });

        // Connect your backend upload API here.
        // Send formData, resourceType and file using FormData.
    };

    const labelClass = "mb-1.5 block text-sm font-medium";

    const inputClass =
        "w-full rounded-lg border border-primary/20 bg-white px-3 py-2.5 text-sm outline-none focus:border-primary focus:ring-1 focus:ring-primary";

    return (
        < >
            <Header />
            {/* MAIN */}


            <main className="mx-auto w-[90%] max-w-3xl flex-1 px-4 py-6 sm:px-6">

                <div className="mb-5">
                    <h2 className="text-2xl font-bold">Upload Study Material</h2>
                    <p className="mt-1 text-sm text-text-default/60">
                        Share notes and resources with students across Pakistan.
                    </p>
                </div>

                {message && (
                    <p className={`mb-4 rounded-lg p-3 text-sm ${message.startsWith("Your notes")
                        ? "bg-success/10 text-success"
                        : "bg-error/10 text-error"
                        }`}>
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Resource type */}
                    <section className="rounded-xl border border-primary/15 bg-white p-4">
                        <h3 className="mb-3  font-semibold">Resource Type</h3>
                        <div className="flex flex-wrap gap-3">
                            {resourceTypes.map(type => (
                                <button
                                    key={type}
                                    type="button"
                                    onClick={() => setResourceType(type)}
                                    className={`rounded-lg px-3 py-2 text-sm font-medium transition ${resourceType === type
                                        ? "bg-primary text-white"
                                        : "border border-primary/20 text-text-default hover:bg-background"
                                        }`}
                                >
                                    {type}
                                </button>
                            ))}
                        </div>
                    </section>

                    {/* Details */}
                    <section className="space-y-3 rounded-xl border border-primary/15 bg-white p-4">
                        <h3 className="font-semibold">Note Details</h3>

                        <div>
                            <label htmlFor="title" className={labelClass}>Note Title </label>
                            <input id="title" name="title" value={formData.title}
                                onChange={updateField} required
                                placeholder="Enter note title" className={inputClass} />
                        </div>

                        <div>
                            <label htmlFor="university" className={labelClass}>University </label>
                            <input type="search" id="university" title='university name' name="university" 
                                value={formData.university} onChange={updateField}
                                required placeholder="Enter university" className={inputClass} />
                            {/* <datalist id="universities">
                                {universities.map(u => <option key={u} value={u} />)}
                            </datalist> */}
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                            <div>
                                <label htmlFor="department" className={labelClass}>Department </label>
                                <select id="department" name="department"
                                    value={formData.department} onChange={updateField}
                                    className={inputClass}>
                                    {departments.map(d => <option key={d}>{d}</option>)}
                                </select>
                            </div>

                            <div>
                                <label htmlFor="semester" className={labelClass}>Semester </label>
                                <select id="semester" name="semester"
                                    value={formData.semester} onChange={updateField}
                                    className={inputClass}>
                                    {semesters.map(s => <option key={s}>{s}</option>)}
                                </select>
                            </div>
                        </div>

                        <div>
                            <label htmlFor="course" className={labelClass}>Course </label>
                            <input id="course" name="course" value={formData.course}
                                onChange={updateField} required
                                placeholder="e.g. CS-301 Operating Systems" className={inputClass} />
                        </div>
                    </section>

                    {/* File upload */}
                    <section className="rounded-xl border border-primary/15 bg-white p-4">
                        <h3 className="font-semibold">Attachment</h3>
                        <p className="mb-3 mt-1 text-xm text-text-default/60">
                            File Should be <strong>(PDF)</strong> Max-size<strong>:10MB</strong>
                        </p>

                        <input
                            id="file-picker"
                            ref={fileInput}
                            type="file"
                            accept=".pdf"
                            className="sr-only"
                            onChange={e => handleFile(e.target.files?.[0])}
                        />

                        {!file ? (
                            <div
                                onDragOver={e => {
                                    e.preventDefault();
                                    setDragging(true);
                                }}
                                onDragLeave={() => setDragging(false)}
                                onDrop={e => {
                                    e.preventDefault();
                                    setDragging(false);
                                    handleFile(e.dataTransfer.files?.[0]);
                                }}
                                className={`rounded-lg border-2 border-dashed p-5 text-center ${dragging ? "border-primary bg-primary/10" : "border-primary/25 bg-background"
                                    }`}
                            >
                                <p className="mb-2 text-2xl text-primary">↑</p>
                                <p className="text-sm font-medium">Drag and drop your file</p>
                                <p className="my-2 text-xs text-text-default/60">or</p>

                                <label
                                    htmlFor="file-picker"
                                    className="inline-flex cursor-pointer items-center rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-hover active:bg-primary-pressed"
                                >
                                    Choose File
                                </label>
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg bg-background p-3">
                                <div className="min-w-0">
                                    <p className="truncate text-sm font-semibold">{file.name}</p>
                                    <p className="text-xs text-text-default/60">
                                        {(file.size / 1048576).toFixed(2)} MB
                                    </p>
                                </div>

                                <div className="flex gap-3 text-sm font-semibold">
                                    <label htmlFor="file-picker" className="cursor-pointer text-primary">
                                        Replace
                                    </label>
                                    <button type="button" onClick={() => {
                                        setFile(null);
                                        fileInput.current.value = "";
                                    }} className="text-error cursor-pointer">
                                        Remove
                                    </button>
                                </div>
                            </div>
                        )}
                    </section>
                    <button
                        type="submit"
                        className=" w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-primary-hover active:bg-primary-pressed">
                        <Upload size={17} />
                        Upload Notes
                    </button>
                </form>
            </main>
            <Footer />
        </>
    );
}
