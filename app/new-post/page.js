import PostForm from "@/components/post-form";
import { storePost } from "@/lib/posts";
import { redirect } from "next/navigation";

export default function NewPostPage() {
	async function createPostHandler(prevFormData, formData) {
		"use server";
		const title = formData.get("title");
		const image = formData.get("image");
		const content = formData.get("content");

		await storePost({ imageUrl: "", title, content, userId: 1 });

		let errors = [];

		if (title.trim().length === 0 || !title) {
			errors.push("Title is required");
		}
		if (image === null) {
			errors.push("Image is required");
		}
		if (content.trim().length === 0 || !content) {
			errors.push("Content is required");
		}
		if (errors.length > 0) {
			return { errors };
		}
		redirect("/");
	}

	return <PostForm action={createPostHandler} />;
}
