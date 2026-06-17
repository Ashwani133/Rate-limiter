in-memory-rate-limiter
- Pros: 
    - Limits the user after it hits the rate limit

- Cons
    - State lost on restart
    - Doesn't work across multiple servers
    - Memory grows indefinitely 

03-cleanup-expired-users
    - We are keeping all the unwanted states that takes up the memory over time.


04-sliding window
    - It solves the boundary burst problem

     Window A
|------------------|
00                10

               ↑
          5 requests


Window B
|------------------|
10                20

↑
5 requests


05-token-bucket
