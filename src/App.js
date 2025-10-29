import React, { Component } from 'react';
import Navbar from './components/Navbar';
import News from './components/News';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoadingBar from "react-top-loading-bar";

class App extends Component {
 pageSize=12
 state={
  progress:0
 }

 setProgress=(progress)=>{
  this.setState({progress:progress})
 }

  render() {
    return (
      <div>
        <Router>
          <Navbar />
            <LoadingBar
            height={3}
            color="#f8f8f8ff"
            progress={this.state.progress}
          />
          <Routes>
            <Route  exact path="/" element={<News setProgress={this.setProgress}

 key="python"pageSize={this.pageSize} category="python" />} />
            <Route  exact path="/about" element={<News setProgress={this.setProgress}

 key="about"pageSize={this.pageSize} category="about" />} />
            <Route  exact path="/business" element={<News setProgress={this.setProgress}

 key="business"pageSize={this.pageSize} category="business" />} />
            <Route  exact path="/entertainment" element={<News setProgress={this.setProgress}

 key="entertainment"pageSize={this.pageSize} category="entertainment" />} />
            <Route  exact path="/health" element={<News setProgress={this.setProgress}

 key="health"pageSize={this.pageSize} category="health" />} />
            <Route  exact path="/science" element={<News setProgress={this.setProgress}

 key="science"pageSize={this.pageSize} category="science" />} />
            <Route  exact path="/sports" element={<News setProgress={this.setProgress}

 key="sports"pageSize={this.pageSize} category="sports" />} />
            <Route  exact path="/technology" element={<News setProgress={this.setProgress}

 key="technology"pageSize={this.pageSize} category="technology" />} />
          </Routes>
        </Router>
      </div>
    );
  }
}

export default App;
