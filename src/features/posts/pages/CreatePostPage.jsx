
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

import { createPost } from "../api/postApi";


const postSchema = z.object({
  title: z
    .string()
    .trim()
    .min(5, "Title must be at least 5 characters"),

  body: z
    .string()
    .trim()
    .min(20, "Description must be at least 20 characters"),
});

function CreatePostPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

 
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  
  const mutation = useMutation({
    mutationFn: createPost,

    onSuccess: (newPost) => {
      queryClient.setQueryData(["posts"], (oldPosts) => [
        newPost,
        ...(oldPosts ?? []),
      ]);

      reset();
      navigate("/");
    },
  });

  
  const submitPost = (formData) => {
    mutation.mutate({
      ...formData,
      userId: 1,
    });
  };

  return (
    <main className="page-container create-post-page">
      <div className="create-post-card">
        <span className="section-eyebrow">NEW ARTICLE</span>

        <h1>Create a New Post</h1>

        <p className="create-post-description">
          Share your thoughts and ideas with the community.
        </p>

        <form onSubmit={handleSubmit(submitPost)}>
          <div className="form-group">
            <label htmlFor="title">Post Title</label>

            <input
              type="text"
              id="title"
              placeholder="Enter post title"
              {...register("title")}
            />

            {errors.title && (
              <p className="field-error">
                {errors.title.message}
              </p>
            )}
          </div>

          <div className="form-group">
            <label htmlFor="body">Description</label>

            <textarea
              id="body"
              rows="7"
              placeholder="Enter your article"
              {...register("body")}
            />

            {errors.body && (
              <p className="field-error">
                {errors.body.message}
              </p>
            )}
          </div>

          {mutation.isError && (
            <p className="field-error">
              Failed to create post. Please try again.
            </p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={mutation.isPending}
            >
              {mutation.isPending
                ? "Publishing..."
                : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default CreatePostPage;
