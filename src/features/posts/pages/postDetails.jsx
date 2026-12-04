import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";


import {
  getPostById,
  getPostComments,
  deletePost,
} from "../api/postApi";



function PostDetailPage() {
  const { id } = useParams();
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const [showComments, setShowComments] = useState(true);

const {
  data: post,
  isLoading: postLoading,
  isError: postError,
} = useQuery({
  queryKey: ["post", String(id)],
  queryFn: () => getPostById(id),
});



const deleteMutation = useMutation({
  mutationFn: deletePost,

  onSuccess: (_, deletedId) => {
    
    queryClient.setQueryData(["posts"], (oldPosts = []) =>
      oldPosts.filter((post) => post.id !== Number(deletedId))
    );

    // remove chache from detail page
    queryClient.removeQueries({
      queryKey: ["post", String(deletedId)],
    });

   
    navigate("/");
  },
});

  
  const {
    data: comments,
    isLoading: commentsLoading,
    isError: commentsError,
  } = useQuery({
    queryKey: ["postComments", id],
    queryFn: () => getPostComments(id),
  });

  if (postLoading) {
    return (
      <div className="page-container post-page">
        <p className="status-message">Loading post...</p>
      </div>
    );
  }

  if (postError || !post) {
    return (
      <div className="page-container post-page">
        <p className="error-message">Unable to load this post.</p>
        <Link to="/">Go back home</Link>
      </div>
    );
  }

  return (
    <main className="page-container post-page">
      <Link to="/" className="back-link">
        ← Back to posts
      </Link>

      {/* Post Card */}
      <article className="post-card">
        <span className="post-label">Blog Post</span>

        <h1 className="post-title">
          {post.title}
        </h1>

        <p className="post-body">
          {post.body}
        </p>

<div className="post-meta">
  Post #{post.id} · Author ID: {post.userId}
</div>

<div className="post-actions">
  <Link
    to={`/posts/${post.id}/edit`}
    className="edit-post-button"
  >
    Edit Post
  </Link>

  <button
    className="delete-post-button"
    onClick={() => {
      const confirmed = window.confirm(
        "Are you sure you want to delete this post?"
      );

      if (confirmed) {
        deleteMutation.mutate(id);
      }
    }}
    disabled={deleteMutation.isPending}
  >
    {deleteMutation.isPending ? "Deleting..." : "Delete Post"}
  </button>
</div>
      </article>

      {/* Comments Section */}
      <section className="comments-section">
        <div className="comments-header">
          <h2 className="comments-title">
            Comments
          </h2>

          <button
            className="toggle-button"
            onClick={() => setShowComments((previous) => !previous)}
          >
            {showComments ? "Hide Comments" : "Show Comments"}
          </button>
        </div>

        {showComments && (
          <>
            {commentsLoading && (
              <p className="status-message">
                Loading comments...
              </p>
            )}

            {commentsError && (
              <p className="error-message">
                Unable to load comments.
              </p>
            )}

            {comments && (
              <>
                <p className="comments-count">
                  {comments.length} Comments
                </p>

                <div className="comment-list">
                  {comments.map((comment) => (
                    <article
                      className="comment-card"
                      key={comment.id}
                    >
                      <div className="comment-top">
                        <div className="comment-avatar">
                          {comment.name.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <h3 className="comment-name">
                            {comment.name}
                          </h3>

                          <p className="comment-email">
                            {comment.email}
                          </p>
                        </div>
                      </div>

                      <p className="comment-body">
                        {comment.body}
                      </p>
                    </article>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </section>
    </main>
  );
}

export default PostDetailPage;