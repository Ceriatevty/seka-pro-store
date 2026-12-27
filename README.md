Create new Single Redirect
This template works without changes, but feel free to modify the URL pattern to redirect traffic from www to non-www versions if required.
Redirect from WWW to root [seka-pro-store]
Give your rule a descriptive name.


If incoming requests match…

Wildcard pattern

Only apply the rule to requests matching the wildcard pattern


Custom filter expression

Only apply the rule to requests matching the custom filter expression


All incoming requests

Apply the rule to all requests

https://www.*seka-pro-store 
By using the asterisk (*) character to create a pattern that can match many requests e.g. https://*.seka-pro-store.com/files/*

Then...
Redirect to target URL. This can be static or dynamic using a wildcard replacement ${1}, ${2}, etc.
https://${1}
e.g. https://seka-pro-store.com/${1}/${2}

301
Redirect POST requests?

To prevent the request method being changed to GET, use a 307/308 redirect instead. 
Learn more

Preserve query string
Cancel
Rule validation passed

My ceriatevty
