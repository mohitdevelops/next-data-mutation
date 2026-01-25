"use server";
import { uploadImage } from "@/lib/cloudinary";
import { storePost, updatePostLikeStatus } from "@/lib/posts";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createPostHandler(_, formData) {
	const title = formData.get("title");
	const image = formData.get("image");
	const content = formData.get("content");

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
	let imageUrl;
	try {
		imageUrl = await uploadImage(image);
	} catch (error) {
		throw new Error("Failed to upload the image");
	}

	await storePost({ imageUrl, title, content, userId: 1 });

	revalidatePath("/", "layout");
	redirect("/feed");
}

export async function togglePostLikeStatus(postId) {
	updatePostLikeStatus(postId, 2);
	revalidatePath("/feed");
}
