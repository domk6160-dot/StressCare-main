"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";

import {
    useStaffStudents,
} from "@/hooks/useStaffStudents";

export default function StaffStudentsPage() {

    const {
        students,
        loading,
    } = useStaffStudents();

    const [
        keyword,
        setKeyword,
    ] = useState("");

    const [
        major,
        setMajor,
    ] = useState("");

    const [
        year,
        setYear,
    ] = useState("");

    const filtered =
        useMemo(() => {

            return students.filter(
                (student: any) => {

                    const matchKeyword =
                        student.fullname
                            .toLowerCase()
                            .includes(
                                keyword.toLowerCase()
                            )

                        ||

                        student.studentId
                            .toLowerCase()
                            .includes(
                                keyword.toLowerCase()
                            );

                    const matchMajor =
                        major === ""

                        ||

                        student.major.name === major;

                    const matchYear =
                        year === ""

                        ||

                        String(student.year) === year;

                    return (
                        matchKeyword &&
                        matchMajor &&
                        matchYear
                    );

                }

            );

        }, [
            students,
            keyword,
            major,
            year,
        ]);

    if (loading) {

        return (
            <main className="p-8">
                กำลังโหลด...
            </main>
        );

    }

    const majors = [
        ...new Set(
            students.map(
                (s: any) =>
                    s.major.name
            )
        ),
    ];

    return (

        <main className="space-y-8 p-8">

            <div>

                <h1 className="text-4xl font-bold text-[var(--accent-strong)]">

                    นักศึกษาทั้งหมด

                </h1>

            </div>

            <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow" style={{ boxShadow: "var(--shadow)" }}>

                <div className="mb-6 grid gap-4 md:grid-cols-3">

                    <div className="relative">

                        <Search
                            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-muted)]"
                            size={18}
                        />

                        <input
                            value={keyword}
                            onChange={(e) =>
                                setKeyword(
                                    e.target.value
                                )
                            }
                            placeholder="ค้นหา"
                            className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] py-3 pl-11 text-[var(--content-text)] placeholder:text-[var(--content-muted)] focus:border-[var(--accent)] focus:outline-none"
                        />

                    </div>

                    <select
                        value={major}
                        onChange={(e) =>
                            setMajor(
                                e.target.value
                            )
                        }
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--content-text)] focus:border-[var(--accent)] focus:outline-none"
                    >

                        <option value="">
                            ทุกสาขา
                        </option>

                        {majors.map(
                            (m) => (

                                <option
                                    key={m}
                                    value={m}
                                >

                                    {m}

                                </option>

                            )
                        )}

                    </select>

                    <select
                        value={year}
                        onChange={(e) =>
                            setYear(
                                e.target.value
                            )
                        }
                        className="rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 text-[var(--content-text)] focus:border-[var(--accent)] focus:outline-none"
                    >

                        <option value="">
                            ทุกชั้นปี
                        </option>

                        {[1,2,3,4].map(
                            (y) => (

                                <option
                                    key={y}
                                    value={y}
                                >

                                    ปี {y}

                                </option>

                            )
                        )}

                    </select>

                </div>
                                <div className="overflow-x-auto">

                    <table className="w-full">

                        <thead className="bg-[var(--surface-muted)] text-[var(--content-muted)]">

                            <tr>

                                <th className="p-4 text-left">

                                    รหัสนักศึกษา

                                </th>

                                <th className="p-4">

                                    ชื่อ

                                </th>

                                <th className="p-4">

                                    สาขา

                                </th>

                                <th className="p-4">

                                    ชั้นปี

                                </th>

                                <th className="p-4">

                                    อาจารย์ที่ปรึกษา

                                </th>

                                <th className="p-4">

                                    คะแนนล่าสุด

                                </th>

                                <th className="p-4">

                                    ระดับ

                                </th>

                                <th className="p-4">

                                    BPM

                                </th>

                                <th className="p-4">

                                    SpO₂

                                </th>

                                <th className="p-4">

                                    รายละเอียด

                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {filtered.length === 0 ? (

                                <tr>

                                    <td
                                        colSpan={10}
                                        className="p-8 text-center text-[var(--content-muted)]"
                                    >

                                        ไม่พบข้อมูลนักศึกษา

                                    </td>

                                </tr>

                            ) : (

                                filtered.map(
                                    (
                                        student: any
                                    ) => {

                                        const result =
                                            student.results?.[0];

                                        return (

                                            <tr
                                                key={
                                                    student.id
                                                }
                                                className="border-b border-[var(--border)] hover:bg-[var(--surface-muted)]"
                                            >

                                                <td className="p-4">

                                                    {student.studentId}

                                                </td>

                                                <td className="p-4">

                                                    {student.fullname}

                                                </td>

                                                <td className="p-4">

                                                    {student.major.name}

                                                </td>

                                                <td className="p-4 text-center">

                                                    ปี {student.year}

                                                </td>

                                                <td className="p-4">

                                                    {student.advisor
                                                        ?.fullname ??
                                                        "-"}

                                                </td>

                                                <td className="p-4 text-center font-bold">

                                                    {result?.stressScore ??
                                                        "-"}

                                                </td>

                                                <td className="p-4 text-center">

                                                    {result
                                                        ?.stressLevel ===
                                                    "LOW" ? (

                                                        <span className="status-low rounded-full px-3 py-1 text-sm font-semibold">

                                                            ต่ำ

                                                        </span>

                                                    ) : result
                                                          ?.stressLevel ===
                                                      "MEDIUM" ? (

                                                        <span className="status-medium rounded-full px-3 py-1 text-sm font-semibold">

                                                            ปานกลาง

                                                        </span>

                                                    ) : result
                                                          ?.stressLevel ===
                                                      "HIGH" ? (

                                                        <span className="status-high rounded-full px-3 py-1 text-sm font-semibold">

                                                            สูง

                                                        </span>

                                                    ) : (

                                                        "-"

                                                    )}

                                                </td>

                                                <td className="p-4 text-center">

                                                    {result
                                                        ?.pulse
                                                        ?.bpm ??
                                                        "-"}

                                                </td>

                                                <td className="p-4 text-center">

                                                    {result
                                                        ?.pulse
                                                        ?.spo2 ??
                                                        "-"}

                                                </td>

                                                <td className="p-4 text-center">

                                                    <button

                                                        className="rounded-lg bg-[var(--accent)] px-4 py-2 font-semibold text-white transition hover:opacity-90"

                                                    >

                                                        ดูรายละเอียด

                                                    </button>

                                                </td>

                                            </tr>

                                        );

                                    }

                                )

                            )}

                        </tbody>
                    </table>
                </div>
                <div className="mt-6 text-right text-sm text-[var(--content-muted)]">
                    ทั้งหมด {filtered.length} รายการ
                </div>
            </div>
        </main>
    );
}