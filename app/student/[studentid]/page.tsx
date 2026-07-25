export default async function student({ params }: {
    params: Promise<{ studentid: string }>
}) {
    const { studentid } = await params
    return (
        <div>
            สวัสดี รหัสนักเรียนผมคือ, {studentid}
        </div>
    )
}