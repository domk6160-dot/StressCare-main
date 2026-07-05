"use client";

import { useMemo, useState } from "react";

import { Search } from "lucide-react";

import {
    useAdvisorStudents,
} from "@/hooks/useAdvisorStudents";
import Link from "next/link";

export default function AdvisorStudentsPage() {

    const {

        students,

        loading,

    } = useAdvisorStudents();

    const [

        keyword,

        setKeyword,

    ] = useState("");

    const filtered =
        useMemo(() => {

            const key =
                keyword.toLowerCase();

            return students.filter(

                student =>

                    student.fullname
                        .toLowerCase()
                        .includes(key)

                    ||

                    student.studentId
                        .toLowerCase()
                        .includes(key)

            );

        }, [

            students,

            keyword,

        ]);

    if (loading) {

        return (

            <main className="p-8">

                กำลังโหลด...

            </main>

        );

    }

    return (

        <main className="space-y-8 p-8">

            <div>

                <h1 className="text-4xl font-bold text-[var(--accent-strong)]">

                    นักศึกษาในความดูแล

                </h1>

            </div>

            <div className="theme-card rounded-2xl p-6">

                <div className="relative mb-6 max-w-md">

                    <Search
                        size={18}
                        className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--content-muted)]"
                    />

                    <input

                        value={keyword}

                        onChange={e =>
                            setKeyword(
                                e.target.value
                            )
                        }

                        className="w-full rounded-xl border border-[var(--border)] bg-[var(--surface-muted)] p-3 pl-11 text-[var(--content-text)] placeholder:text-[var(--content-muted)] focus:border-[var(--accent)] focus:outline-none"

                        placeholder="ค้นหา"

                    />

                </div>

                <table className="w-full overflow-hidden rounded-xl">

                    <thead>

                        <tr className="border-b border-[var(--border)] bg-[var(--surface-muted)] text-[var(--content-muted)]">

                            <th className="p-4 text-left">

                                รหัส

                            </th>

                            <th>

                                ชื่อ

                            </th>

                            <th>

                                สาขา

                            </th>

                            <th>

                                คะแนน

                            </th>

                            <th>

                                ระดับ

                            </th>

                            <th>

                                BPM

                            </th>

                            <th>

                                ดู

                            </th>

                        </tr>

                    </thead>

                    <tbody>

                        {

                            filtered.map(student => (

                                <tr
                                    key={student.id}
                                    className="border-b border-[var(--border)] transition hover:bg-[var(--surface-muted)]"
                                >

                                    <td className="p-4">

                                        {student.studentId}

                                    </td>

                                    <td>

                                        {student.fullname}

                                    </td>

                                    <td>

                                        {student.major.name}

                                    </td>

                                    <td className="text-center font-semibold">

                                        {

                                            student.results[0]
                                                ?.stressScore ?? "-"

                                        }

                                    </td>

                                    <td className="text-center">

                                        {
                                            student.results[0]?.stressLevel === "HIGH" ? (
                                                <span className="status-high rounded-full px-3 py-1 text-sm font-semibold">
                                                    สูง
                                                </span>
                                            ) : student.results[0]?.stressLevel === "MEDIUM" ? (
                                                <span className="status-medium rounded-full px-3 py-1 text-sm font-semibold">
                                                    ปานกลาง
                                                </span>
                                            ) : student.results[0]?.stressLevel === "LOW" ? (
                                                <span className="status-low rounded-full px-3 py-1 text-sm font-semibold">
                                                    ต่ำ
                                                </span>
                                            ) : (
                                                "-"
                                            )
                                        }

                                    </td>

                                    <td className="text-center">

                                        {

                                            student.results[0]
                                                ?.pulse?.bpm ?? "-"

                                        }

                                    </td>

                                    <td className="text-center">

                                        <Link
                                            href={`/advisor/students/${student.id}`}
                                            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-white transition hover:opacity-90"
                                        >
                                            ดูรายละเอียด
                                        </Link>
                                    </td>

                                </tr>

                            ))

                        }

                    </tbody>

                </table>

            </div>

        </main>

    );

}