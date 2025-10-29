import React, { Component } from 'react';
import NewsItem from './NewsItem';
import Loading from './Loading';
import InfiniteScroll from "react-infinite-scroll-component";
class News extends Component {
  constructor(props) {
    super(props);
    this.state = {
      articles: [],
      page: 1,
      totalResults: 0
    };
    document.title=`${this.props.category}-newsMonkey`;
  }
 

 async updatenews(){
  this.props.setProgress(10);
  const url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=f2ddb23f8d2b418caafa0492e361ce5e&page=${this.state.page}&pageSize=${this.props.pageSize}`;
  this.setState({loading:true});
  this.props.setProgress(30);
  let data=await fetch(url);
  let parsedData = await data.json();
  this.props.setProgress(70);
  this.setState({
      articles: parsedData.articles || [],
      totalResults: parsedData.totalResults,
      loading:false
    });
  this.props.setProgress(100);
}
async componentDidMount() {
  this.props.setProgress(10);
  await this.updatenews(); 
  this.props.setProgress(100);
}

  handlepreclick = async () => {
    this.setState({page:this.state.page-1});
    this.updatenews();
  };

  handlenextclick = async () => {
    this.setState({page:this.state.page+1});
    this.updatenews(); 
  };

  fetchMoreData = async () => {
    this.setState({page:this.state.page+1})
    const url = `https://newsapi.org/v2/everything?q=${this.props.category}&apiKey=f2ddb23f8d2b418caafa0492e361ce5e&page=${this.state.page}&pageSize=${this.props.pageSize}`;
    let data= await fetch(url);
    let parsedData = await data.json();
    this.setState({
        articles:this.state.articles.concat(parsedData.articles),
        totalResults: parsedData.totalResults,
    })
  };

  render() {
    return (
      <>
        <h2 className='text-center p-5'>NewsMonkey - Top Headlines from {this.props.category}</h2>
        {/* {this.state.loading &&<Loading/>} */}
      <InfiniteScroll
          dataLength={this.state.articles.length}
          next={this.fetchMoreData}
          hasMore={this.state.articles.length !== this. state.totalResults}
          loader={<Loading/>}
        >
          <div className="container">
        <div className='row'>
          {this.state.articles.map((element, index) => (
            <div className="col-md-4 my-2" key={index}>
              <NewsItem 
                title={element.title ? element.title.slice(0, 45) : " "} 
                description={element.description ? element.description.slice(0, 88) : " "} 
                imageurl={element.urlToImage} 
                newsurl={element.url} 
                author={element.author}
                date={element.publishedAt}
                source={element.source.name}
              />
            </div>
          ))}
        </div>
        </div>
        </InfiniteScroll>
      </>
    );
  }
}

export default News;
