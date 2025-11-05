function changeMood(mood)
{
   let body = document.body

   let emoji = document.getElementById("emoji")

   let message = document.getElementById("message")

   

   if (mood === "happy")
   {
      body.style.background="#fef08a"

      emoji.textContent="😄"

      message.textContent="You’re feeling happy today!"
   }

   else if (mood === "sad")
   {
      body.style.background="#93c5fd"
      emoji.textContent="😢"
      message.textContent="It's okay to feel sad sometimes."
   }

   else if (mood === "angry")
   {
     body.style.background="#fca5a5"
     emoji.textContent="😡"
     message.textContent="Take a deep breath... you got this!"
   }

   else if (mood === "excited")
   {
    body.style.background="#86efac"
    emoji.textContent="🤩"
    message.textContent="So much energy! Let's go!"
   }
}