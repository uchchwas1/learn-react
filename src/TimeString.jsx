import React from 'react'

class TimeString extends React.Component{

    constructor(props){
        super(props);
        this.state = { date: new Date() };
    }

    componentDidMount(){
        setInterval( () => {
            this.setState({ date: new Date() })
        }, 1000)
    }

    render(){
        return (
            <>
                <h2>Right Now, Time is : <span>{this.state.date.toLocaleTimeString(this.props.time)}</span></h2>
            </>
        );
    }
}

export default TimeString;
