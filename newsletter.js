// Set this to your public Buttondown username when the newsletter is ready.
const buttondownUsername = 'krrish'

function newsletterBox(){
 const user=buttondownUsername.trim()
 const request='mailto:krrish.singhania.2709@gmail.com?subject='+encodeURIComponent('Subscribe to Notes & Essays')+'&body='+encodeURIComponent('Hi Krrish,\n\nPlease send me new essays at this email address. Thank you!')
 const signup=user?`<form method="post" action="https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(user)}">
 <input type="email" required name="email" autocomplete="email" aria-label="Your email address" placeholder="Your email address">
 <input type="hidden" name="embed" value="1">
 <button type="submit">Subscribe →</button></form>`:
 `<a class="request" href="${request}">Subscribe by email →</a>`
 return `<aside class="newsletter" aria-label="Essay subscription">
 <h2>Follow my writing</h2>
 <div>Get occasional essays on finance, economics and the data behind them.</div>
 ${signup}
 <div class="signup-note"><span>${user?'Unsubscribe anytime.':'Send the draft in your email app to request a subscription.'}</span><a href="feed.xml">Subscribe via RSS ↗</a></div>
 </aside>`
}
if(typeof module!=='undefined' && module.exports)module.exports=newsletterBox
