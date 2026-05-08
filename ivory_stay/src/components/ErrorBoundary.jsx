import React from 'react'

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props)
        this.state = { hasError: false, error: null }
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error }
    }

    componentDidCatch(error, info) {
        // You can log the error to an error reporting service here
        // For example: send to Sentry, LogRocket, etc.
        // console.error('ErrorBoundary caught an error', error, info)
    }

    render() {
        if (this.state.hasError) {
            // Simple fallback UI. Accepts optional `fallback` render prop or children.
            if (typeof this.props.fallback === 'function') {
                return this.props.fallback({ error: this.state.error })
            }

            return (
                <div style={{ padding: 20 }}>
                    <h2>Something went wrong.</h2>
                    <p>Our team has been notified. Please try again later.</p>
                </div>
            )
        }

        return this.props.children
    }
}

export default ErrorBoundary
