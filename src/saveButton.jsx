import React from 'react';

class saveButton {
    render(){
        return (
            <>
              <button id = "submit" onClick = {() => func([...fruits,fruit])}>SAVE</button>
            </>
        );
    }
}

export default saveButton;