# Standard Postman Test Scripts

Copy these inline test scripts into each request's `event` block
(`"listen": "test"`).

---

## Health Endpoints

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
pm.test('Status is ok', () => {
  pm.expect(pm.response.json().status).to.eql('ok');
});
```

## Auth — Login (also saves accessToken)

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
const json = pm.response.json();
if (json.data && json.data.accessToken) {
  pm.collectionVariables.set('accessToken', json.data.accessToken);
  console.log('✅ accessToken saved');
}
```

## Auth — Refresh Token (also saves new accessToken)

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
const json = pm.response.json();
if (json.data && json.data.accessToken) {
  pm.collectionVariables.set('accessToken', json.data.accessToken);
  console.log('✅ refreshed accessToken saved');
}
```

## Auth — Logout

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
```

## Users — Get My Profile

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
pm.test('Has data', () => pm.expect(pm.response.json()).to.have.property('data'));
```

## Leads — Public (Create endpoints)

```js
pm.test('Status 200 or 201', () => {
  pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});
```

## Leads — Admin: Get All (saves leadId)

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
const json = pm.response.json();
if (json.data && json.data.leads && json.data.leads.length > 0) {
  pm.collectionVariables.set('leadId', json.data.leads[0]._id);
  console.log('✅ leadId saved:', json.data.leads[0]._id);
}
```

## Leads — Admin: Update / Delete / Export

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
```

## Projects — Public: Get All (saves projectId)

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
const json = pm.response.json();
if (json.data && json.data.projects && json.data.projects.length > 0) {
  pm.collectionVariables.set('projectId', json.data.projects[0]._id);
  console.log('✅ projectId saved:', json.data.projects[0]._id);
}
```

## Projects — Public: Get By ID

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
```

## Projects — Admin: Create (saves projectId)

```js
pm.test('Status 200 or 201', () => {
  pm.expect(pm.response.code).to.be.oneOf([200, 201]);
});
const json = pm.response.json();
if (json.data && json.data._id) {
  pm.collectionVariables.set('projectId', json.data._id);
  console.log('✅ new projectId saved:', json.data._id);
}
```

## Projects — Admin: Update / Delete

```js
pm.test('Status is 200', () => pm.response.to.have.status(200));
```
