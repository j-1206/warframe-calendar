import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (this.state.hasError) {
      return (
        <main>
          <h1>문제가 발생했습니다</h1>
          <p className="desc">{this.state.error?.message}</p>
          <button
            type="button"
            className="retry-btn"
            onClick={this.handleRetry}
          >
            다시 시도
          </button>
        </main>
      );
    }

    return this.props.children;
  }
}
