//Conditional Statements

//1)If Statement

let age = 21;
if (age > 18)
{
    console.log("You can Vote")
} // OP You can vote

let x = "pink";
 
if(x === "black")
{
    console.log("Test1 Passed");
} //this test doesn't giveoutput becausecondition is failed , because both values have same data types but differnt values


if (x === "pink")
{
    console.log("Test2 Passed")
}

//2)If Else Statements 
//write a code to print even and odd numbers
 let num = 5;
 if(num%2 == 0)
 {
    console.log(num,"is Even Number");
 }
 else
 {
    console.log(num, "is Odd Number");
 }//OP 5 is odd number


 //3) Else-if

 let ages = 58;

 if(ages < 20)
 {
    console.log("They are students");
 }
 else if(ages<40)
 {
    console.log("They are Emplyoee");
 }
 else if(ages<=60)
 {
    console.log("They are retired Persons");
 }
 else{
    console.log("They are aged persons");
 }

 //one more example for if else
    let mode = "bright";
    let color;

    if(mode==="White")
    {
        color = "Black";
    }
    else{
        color = "White";
    }
    console.log(color); //Output : White 

//4)Switch
//Mon-7am
//Tue-Thurs-4m
//Fri-9am
//Sat-Sun-8am write a code for this given datausing switch statement
let day="Saturday";
switch(day)
{
   case 'Monday':
      console.log("7am");
      break;
   case 'Tuesday':
   case 'Wednesday':
   case 'Thursday':
      console.log("4am");
      break;
   case 'Friday':
      console.log("9am");
      break;
   case 'Saturday':
   case 'Sunday':
      console.log("8am ");
      break;
   default:
      console.log("7am- Happy weekend!!");

}
