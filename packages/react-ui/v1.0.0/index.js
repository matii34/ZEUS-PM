// React UI Components v1.0.0
// Basic set of UI components

class Button extends React.Component {
  constructor(props) {
    super(props);
    this.state = { clicked: false };
  }

  handleClick() {
    this.setState({ clicked: true });
    if (this.props.onClick) {
      this.props.onClick();
    }
  }

  render() {
    return React.createElement(
      'button',
      {
        className: `btn btn-${this.props.variant || 'primary'}`,
        onClick: () => this.handleClick()
      },
      this.props.children
    );
  }
}

class Modal extends React.Component {
  render() {
    if (!this.props.isOpen) return null;
    
    return React.createElement(
      'div',
      { className: 'modal-overlay' },
      React.createElement(
        'div',
        { className: 'modal-content' },
        React.createElement('h2', null, this.props.title),
        React.createElement('div', { className: 'modal-body' }, this.props.children),
        React.createElement(
          'button',
          { className: 'modal-close', onClick: this.props.onClose },
          '×'
        )
      )
    );
  }
}

// Export components
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { Button, Modal };
}
