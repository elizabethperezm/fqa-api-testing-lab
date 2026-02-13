describe('JSONPlaceholder Suite', () => {
  it('TC - returns 200 and expected title', function () {
    cy.request('GET', 'https://jsonplaceholder.typicode.com/posts/1')
      .then((response) => {
        expect(response.status).to.eq(200);
        expect(response.body).to.have.property(
          'title',
          'sunt aut facere repellat provident occaecati excepturi optio reprehenderit'
        );
      });
  });
});
