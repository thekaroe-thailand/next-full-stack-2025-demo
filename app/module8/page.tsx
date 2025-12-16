export default async function Module8Page() {
    await new Promise((resolve) => setTimeout(resolve, 3000));

    return (
        <div className="flex min-h-[50vh] flex-col items-center justify-center p-8 text-center">
            <h1 className="mb-4 text-4xl font-bold text-gray-800">Module 8 Content</h1>
            <div className="max-w-md space-y-4 text-gray-600">
                <p className="text-xl">
                    ข้อความจากเรา
                </p>
            </div>
        </div>
    );
}
