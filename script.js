

    let input = document.getElementById("inputbox");
    let buttons = document.querySelectorAll("button");

    let string = "";
    let arr = Array.from(buttons);

    arr.forEach(button => {
        button.addEventListener("click", (e) => {
            if (e.target.innerHTML === "=") {
                // Evaluate the string
                string = eval(string);
                input.value = string;
                // Stop further adding "=" to string
                return;
            }
            
            else if (e.target.innerHTML === "AC") {
                string = "";
                input.value = string;
                return;
            }

            else if (e.target.innerHTML === "DEL") {string = string.substring(0, string.length - 1);
                input.value = string;
                return;
            }   

            if (e.target.innerHTML === "=") {
              let expr = string.replace(/(\d+)\%/g, '($1/100)');
              string = eval(expr);
                input.value = string;
                return
            } 
            
        
        
            

            // Add the clicked button value to string
            string += e.target.innerHTML;
            input.value = string; // Update input field
        });
    });
    
        