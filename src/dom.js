let array = [];
increment = 0;
let container = document.querySelector("#container");

while (increment < 10000) {
  array.push(++increment);
}

container.innerHTML = array.join("-");

const element = (
  <h1 className="heading" tabIndex={index}>
    Hello World
  </h1>
);
