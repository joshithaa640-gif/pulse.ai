
import React from 'react'

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props)

    this.state = {
      hasError: false
    }
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    }
  }

  componentDidCatch(error, info) {
    console.error("Error caught: ", error)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="m-5 rounded border-2 border-red-500 bg-red-100 p-5">
          <h2 className="text-xl font-bold text-red-700">
            Something went wrong!
          </h2>

          <p className="mt-2 text-red-600">
            Sorry, an unexpected error occurred. Please try again.
          </p>
        </div>
      )
    }

    return this.props.children
  }
}

export default ErrorBoundary
