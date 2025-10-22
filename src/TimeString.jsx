import React from 'react'

class TimeString extends React.Component{
    
    state = { date: new Date(), local: this.props.time };

    componentDidMount(){
        this.clockTimer = setInterval( () => {
            this.setDate()
        }, 1000);
    }

    componentWillUnmount(){
        clearInterval(this.clockTimer);
    }

    setDate(){
        this.setState({ date: new Date() });
    }

    handleTimeFormat = (local) => {
        console.log(local);
       this.setState({
          local,
       });
    };

    render(){
        const {date, local} = this.state;
        let button;

        if(local === 'bn-BD'){
            button = (
                <button onClick = {this.handleTimeFormat} local="en-US">en US</button>
            );
        }else{
            button = (
                <button onClick = {this.handleTimeFormat} local="bn-BD">bd BD</button>
            );
        }

        return (
            <>
                <h2>Right Now, Time is : <span>{this.state.date.toLocaleTimeString(local)}</span></h2>
                {button}
            </>
        );
    }
}

export default TimeString;
