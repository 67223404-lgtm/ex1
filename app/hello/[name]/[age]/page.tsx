export default async function Hello({ params } = {
    params: Promise<{
        name: string,
        age: string
    }>;
}) {
    const { name, age } = await params;
    return (
        สวัสดีผมชื่อ, {name}, อายุ, {age} ปี
    )
}