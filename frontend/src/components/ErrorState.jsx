export default function ErrorState({ message = "Something went wrong. Please try again." }) {
  return (
    <div className="error-state">
      <h2>⚠️ Oops!</h2>
      <p>{message}</p>
      <button onClick={() => window.location.reload()}>
        Try Again
      </button>
    </div>
  );
}
