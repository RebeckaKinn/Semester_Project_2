export function DisplayUserBiddingHistory(container, bids = []) {
  container.innerHTML = bids.map((item) => renderSingleBidding(item)).join("");
}

function renderSingleBidding(bid) {
  console.log(bid);
  const { id, amount } = bid;
  return /*HTML*/ `
    <div id="${id}">${amount}</div>
    `;
}

/*
{
  "data": [
    {
      "id": "string",
      "amount": 0,
      "bidder": {
        "name": "string",
        "email": "user@example.com",
        "bio": "string",
        "avatar": {
          "url": "https://url.com/image.jpg",
          "alt": "string"
        },
        "banner": {
          "url": "https://url.com/image.jpg",
          "alt": "string"
        }
      },
      "created": "2020-01-01T00:00:00.000Z"
    },
    {
      "id": "string",
      "amount": 0,
      "bidder": {
        "name": "string",
        "email": "user@example.com",
        "bio": "string",
        "avatar": {
          "url": "https://url.com/image.jpg",
          "alt": "string"
        },
        "banner": {
          "url": "https://url.com/image.jpg",
          "alt": "string"
        }
      },
      "created": "2020-01-01T00:00:00.000Z"
    }
    // ...
  ],
  "meta": {
    "isFirstPage": true,
    "isLastPage": true,
    "currentPage": 1,
    "previousPage": null,
    "nextPage": null,
    "pageCount": 1,
    "totalCount": 2
  }
}

*/
