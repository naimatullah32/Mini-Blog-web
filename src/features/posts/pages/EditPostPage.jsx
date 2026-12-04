
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useParams, useNavigate } from "react-router-dom";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { getPostById, updatePost } from "../api/postApi";


const postSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters"),
  body: z.string().trim().min(20, "Description must be at least 20 characters"),
});

function EditPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  
  const {
    handleSubmit,
    register,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(postSchema),
    defaultValues: {
      title: "",
      body: "",
    },
  });

  
  const {
    data: post,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["post", String(id)],
    queryFn: () => getPostById(id),
  });

  
  useEffect(() => {
    if (post) {
      reset({
        title: post.title,
        body: post.body,
      });
    }
  }, [post, reset]);

  
  const mutation = useMutation({
    mutationFn: updatePost,

onSuccess: (updatedPost) => {
  // Update individual post cache
  queryClient.setQueryData(
    ["post", String(id)],
    updatedPost
  );

  
  queryClient.setQueryData(["posts"], (oldPosts = []) =>
    oldPosts.map((item) =>
      item.id === updatedPost.id ? updatedPost : item
    )
  );

  navigate(`/posts/${id}`);
},
  });

 
  const submitPost = (formData) => {
    mutation.mutate({
      id,
      postData: {
        ...formData,
        userId: post.userId,
      },
    });
  };

 
  if (isLoading) {
    return (
      <main className="page-container">
        <p className="status-message">Loading post...</p>
      </main>
    );
  }

  
  if (isError) {
    return (
      <main className="page-container">
        <p className="error-message">
          Unable to load post: {error.message}
        </p>

        <button
          className="primary-button"
          onClick={() => navigate("/")}
        >
          Go Home
        </button>
      </main>
    );
  }

  
  if (!post) {
    return (
      <main className="page-container">
        <p>Post not found.</p>
      </main>
    );
  }

  return (
    <main className="page-container create-post-page">
      <div className="create-post-card">
        <span className="section-eyebrow">EDIT ARTICLE</span>

        <h1>Edit Your Post</h1>

        <p className="create-post-description">
          Update your article title and description.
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
              placeholder="Enter description"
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
              Failed to update post. Please try again.
            </p>
          )}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => navigate(`/posts/${id}`)}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={mutation.isPending}
            >
              {mutation.isPending ? "Updating..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

export default EditPostPage;
