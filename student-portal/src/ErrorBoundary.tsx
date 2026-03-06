import { Component, ReactNode } from "react";

interface Props {
  children: ReactNode;
  fallback: ReactNode;
}

interface State {
  hasError: boolean;
}

class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  resetError = () => {
    this.setState({ hasError: false });
  };

  render() {
    if (this.state.hasError) {
      // inject a retry button if the fallback is a function or element
      return (
        <>
          {this.props.fallback}
          <button onClick={this.resetError} style={{ marginTop: 8 }}>
            Try Again
          </button>
        </>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
