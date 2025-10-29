import React, { Component } from 'react'

class NewsItem extends Component {
  render() {
    let {title,description,imageurl,date,author,source,newsurl}=this.props;
    return (
      <div>
        <div className="card" style={{width:"18rem"}}>
          <div style={{display:'flex',justifyContent:'flex-end',position:'absolute',right:'0'}}>
          <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger pl-0">{source}
            <span className="visually-hidden">unread messages</span></span></div>

            <img src={imageurl?imageurl:"https://static.toiimg.com/thumb/msid-124617774,imgsize-34770,width-400,resizemode-4/124617774.jpg"} className="card-img-top" alt="/"/>
            <div className="card-body">
                <h5 className="card-title">{title}...</h5>
                <p className="card-text">{description}...</p>
                <p className="card-text"><small className="text-body-secondary">by {!author? "unknown":author} on {new Date(date).toGMTString()}</small></p>
                <a href={newsurl} target="_blank"  rel="noreferrer" className="btn btn-primary">Read more</a>
            </div>
            </div>
      </div>
    )
  }
}

export default NewsItem
