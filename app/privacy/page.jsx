export const metadata = {
    title: "Privacy Policy · Promptopia",
};

const Privacy = () => {
    return (
        <section className="w-full max-w-3xl flex flex-col gap-5 pb-16">
            <h1 className="head_text text-left">
                <span className="blue_gradient">Privacy Policy</span>
            </h1>
            <p className="desc text-left">Last updated: December 2026</p>

            <h2 className="text-xl font-semibold">What we collect</h2>
            <p className="text-gray-700">
                When you sign in with Google, Promptopia receives your name, email address and profile
                photo from your Google account. We also store the prompts and tags you post.
            </p>

            <h2 className="text-xl font-semibold">How we use it</h2>
            <p className="text-gray-700">
                Your name and photo are shown next to the prompts you post. Your email is used only to
                identify your account and is not shown to other users. We don’t sell or share your
                information with anyone.
            </p>

            <h2 className="text-xl font-semibold">Where it’s stored</h2>
            <p className="text-gray-700">
                Your account and prompts are stored in a MongoDB Atlas database. Sign-in is handled by
                Google through NextAuth.
            </p>

            <h2 className="text-xl font-semibold">Deleting your data</h2>
            <p className="text-gray-700">
                You can delete your own prompts at any time from your profile. To delete your account,
                contact wangxiaoyanan1023@gmail.com.
            </p>
        </section>
    );
};

export default Privacy;