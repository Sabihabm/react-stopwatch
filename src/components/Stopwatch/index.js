import {Component} from 'react'
import './index.css'

class Stopwatch extends Component {
  state = {
    timeElapsedinSeconds: 0,
    isTimerRunning: false,
  }

  onclickStart = () => {
    const {isTimerRunning} = this.state
    if (!isTimerRunning) {
      this.setState({isTimerRunning: true})
      this.intervalId = setInterval(this.onTick, 1000)
    }
  }

  onTick = () => {
    this.setState(prevState => ({
      timeElapsedinSeconds: prevState.timeElapsedinSeconds + 1,
    }))
  }

  onclickStop = () => {
    clearInterval(this.intervalId)
    this.setState({isTimerRunning: false})
  }

  onclickReset = () => {
    clearInterval(this.intervalId)
    this.setState({
      isTimerRunning: false,
      timeElapsedinSeconds: 0,
    })
  }

  render() {
    const {timeElapsedinSeconds} = this.state
    const minutes = Math.floor(timeElapsedinSeconds / 60)
    const seconds = timeElapsedinSeconds % 60

    const minutesToDisplay = String(minutes).padStart(2, '0')
    const secondsToDisplay = String(seconds).padStart(2, '0')
    return (
      <div className="app-container">
        <div className="stopwatch-container">
          <h1 className="stopwatch">Stopwatch</h1>
          <div className="timer-container">
            <div className="timer">
              <img
                src="https://assets.ccbp.in/frontend/react-js/stopwatch-timer.png "
                className="timer-image"
                alt="stopwatch"
              />
              <h1 className="timer-text">Timer</h1>
            </div>
            <h1 className="stopwatch-timer">
              {minutesToDisplay}:{secondsToDisplay}
            </h1>
            <div className="timer-buttons">
              <button
                className="btn start-button "
                onClick={this.onclickStart}
                type="button"
              >
                Start
              </button>
              <button
                className="btn stop-button "
                onClick={this.onclickStop}
                type="button"
              >
                Stop
              </button>
              <button
                className="btn reset-button "
                onClick={this.onclickReset}
                type="button"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}
export default Stopwatch
