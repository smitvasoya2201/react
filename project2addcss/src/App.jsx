const styles = {
  paragraph: {
    color: 'blue',
    fontSize: '16px',
    textAlign: 'center',
  },
  heading: {
    color: 'green',
    fontSize: '24px',
  },
}
function App() {


  return (
    <div>
      <h1 style={styles.heading}>Welcome to React</h1>
      <p style={styles.paragraph}>This is a simple React application.</p>
      <h4 style={styles.heading}>this is a heading</h4>
      <h6 style={{color : "red", fontSize: '14px', textAlign: 'center'}}>this for h6</h6>

    </div>
  )
}

export default App
