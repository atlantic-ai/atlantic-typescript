# Reference

## Runs

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">listRuns</a>({ ...params }) -> Atlantic.RunListItem[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The organization's runs, newest first, a page at a time. For the next page, pass the `id` of the last run you have as `cursor`; a page shorter than `limit` is the last one.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.listRuns({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  cursor: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  limit: 8.08,
  outcome: 'merged,closed',
  exceptOutcome: 'cancelled,nothing_to_do',
  repository: 'repository',
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRunsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">startRun</a>({ ...params }) -> Atlantic.Run</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Queues a run on the organization's repositories and answers at once. With a `task`, the run works on that task; without one, it looks through the organization's connected sources for a problem worth fixing. Follow it with `GET /runs/{id}` or `GET /runs/{id}/timeline`. A task start is safe to retry: the same `streamId` returns the run the first request started instead of starting another.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.startRun({
  organizationId: 'f0172d76-9293-450c-83a3-679ffc6bae6d',
  streamId: 'f643fb0f-8df0-4115-b53d-90ab77ef1ace',
  targetRepo: 'acme/api',
  task: {
    ref: 'ENG-123',
    title: 'Apply the discount code to the checkout total',
    detail: 'detail',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.StartRunDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getRun</a>({ ...params }) -> Atlantic.RunDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The run as it stands now, with what to do about it when it did not finish cleanly (`remedy`) and what it was charged.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getRun({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getWhoSeesRun</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The run’s visibility, what the organization may do with it, and every member and group it is shared with.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getWhoSeesRun({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetWhoSeesRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">changeWhoSeesRun</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes the run’s `visibility` or `orgAccess`; fields left out stay as they are. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.changeWhoSeesRun({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ChangeWhoSeesRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">shareRun</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replaces every member and group the run is shared with. Each must belong to the organization. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.shareRun({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  body: {
    grants: [
      {
        principalType: 'user',
        principalId: 'ebdf685e-db96-4a74-bee8-0961be0479ac',
        access: 'view',
      },
    ],
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ShareRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">cancelRun</a>({ ...params }) -> Atlantic.Run</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stops a queued or running run.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.cancelRun({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.CancelRunRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getRunsCodeChanges</a>({ ...params }) -> Atlantic.RunFileDiff[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The changes in each of the run's pull requests, file by file, as GitHub has them now. Empty until the run opens a pull request.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getRunsCodeChanges({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetRunsCodeChangesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getSignInLinkToRunsPreview</a>({ ...params }) -> Atlantic.PreviewAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A link that signs a browser in to the run's preview as you. Open it within a minute.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getSignInLinkToRunsPreview({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  return: [],
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetSignInLinkToRunsPreviewRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">listRunsPreviewShareLinks</a>({ ...params }) -> Atlantic.PreviewShare[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The links that still open the preview, newest first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.listRunsPreviewShareLinks({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRunsPreviewShareLinksRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">shareRunsPreview</a>({ ...params }) -> Atlantic.PreviewShare</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Makes a link that opens the run's preview for someone outside the organization, without an account. By default a link works for a week and a preview has at most 20 open links; answers `400` at that limit.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.shareRunsPreview({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ShareRunsPreviewRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">revokePreviewShareLink</a>({ ...params }) -> Atlantic.PreviewShareRevoked</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The link, and every browser it already signed in, stops opening the preview.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.revokePreviewShareLink({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  shareId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.RevokePreviewShareLinkRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getRunsTestCoverage</a>({ ...params }) -> Atlantic.RunQaCoverage</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every test scenario the run planned, by repository, with its result on the last commits the run pushed, and whether all the required ones passed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getRunsTestCoverage({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetRunsTestCoverageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">giveRunLoginForItsTests</a>({ ...params }) -> Atlantic.QaLoginReceipt</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stores, encrypted, the account the run's browser test signs in with, for the run's first repository; later runs on that repository use it too. A run waiting for a login picks it up, and one that stopped for want of a login continues (`resumed: true`).

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.giveRunLoginForItsTests({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  email: 'email',
  password: 'password',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.SubmitQaLoginDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">listRunsTestRecordings</a>({ ...params }) -> Atlantic.RunRecordings</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Videos of the run's browser and mobile test sessions, from its latest round of tests.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.listRunsTestRecordings({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRunsTestRecordingsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">requestFixesOnRunsPullRequest</a>({ ...params }) -> Atlantic.Run</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Sends a finished run back to work on the pull request it opened: it changes the branch, boots the preview and tests it again. Leave `guidance` empty to have it address the findings already on the pull request.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.requestFixesOnRunsPullRequest({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.RequestFixesDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">runFinishedRunAgain</a>({ ...params }) -> Atlantic.Run</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts a new run for the same record and repositories as a finished one. The new run starts from the beginning and is told how the earlier one went; `rerunOf` on the new run names the earlier one.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.runFinishedRunAgain({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  streamId: '81bc5e22-8233-43d8-9e99-a02a4b036b03',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.RerunRunDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">getRunsTimeline</a>({ ...params }) -> Atlantic.RunTimelineEvent[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every event the run has recorded so far, in order. Poll it while the run is in progress, or read it once at the end.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.getRunsTimeline({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetRunsTimelineRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.runs.<a href="/src/api/resources/runs/client/Client.ts">countRuns</a>({ ...params }) -> Atlantic.RunCounts</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

How many runs the organization has, in all and under each outcome `GET /runs` filters by.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.runs.countRuns({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  repository: 'repository',
  search: 'search',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.CountRunsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RunsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Sessions

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">listSessions</a>({ ...params }) -> Atlantic.SessionSummary[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The organization’s sessions, most recent activity first, without their threads. To read the next page, pass the `id` of the last session you have as `cursor`; a page shorter than `limit` is the last.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.listSessions({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  cursor: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  limit: 5.04,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListSessionsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">startSession</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts a conversation with the agent and sends its first message; the agent starts answering at once. The agent reads the organization’s settings, sources, runs and code, and when asked starts runs, asks for fixes on pull requests or turns watching on. With `autonomy: ask` (the default) each such change waits for a member’s approval (`POST /sessions/{id}/approvals/{eventId}`); with `auto` it is made at once. Follow the answer with `GET /sessions/{id}/live`, or read `GET /sessions/{id}` until `working` is false. Refused when a repository is not among the organization’s, or when the organization’s plan allows no more work.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.startSession({
  organizationId: 'cff297ed-d079-4bad-9667-34578ef462db',
  prompt: 'prompt',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.StartFactorySessionDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">getSession</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The session with its whole thread, the runs it started or acted on, and the pull requests it opened.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.getSession({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">changeSession</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes the session’s `autonomy`, its `capability`, or the repositories its runs may change. Fields left out stay as they are; an empty `targetRepos` goes back to the organization’s own selection. `addRepos` and `removeRepos` change the list as it is now, keeping what another member changed meanwhile. Refused when a repository is not among the organization’s.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.changeSession({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.UpdateFactorySessionDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">getWhoSeesSession</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The session’s visibility, what the organization may do with it, and every member and group it is shared with.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.getWhoSeesSession({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetWhoSeesSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">changeWhoSeesSession</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Changes the session’s `visibility` or `orgAccess`; fields left out stay as they are. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.changeWhoSeesSession({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ChangeWhoSeesSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">shareSession</a>({ ...params }) -> Atlantic.WorkAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replaces every member and group the session is shared with. Each must belong to the organization. Its creator may change it, and so may someone whose role lets them act on everyone’s items of this kind; once the organization locks sharing, only someone who may change its settings can. Answers `404` where the organization has sharing turned off.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.shareSession({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  body: {
    grants: [
      {
        principalType: 'user',
        principalId: 'ebdf685e-db96-4a74-bee8-0961be0479ac',
        access: 'view',
      },
    ],
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ShareSessionRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">approveOrDeclineProposedChange</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Decides an `approval` entry the agent added under `autonomy: ask`. `approve` makes the change at once, as the member the key acts for, and records what it did in the entry’s `output` (or `status: failed` and why); `decline` leaves it undone. Once no other change waits for a decision, the agent carries on; decided while it answers, it reads the decision after that answer. Refused with `409` when the change was already decided, and with `403` on an MCP command’s card decided by anyone but the member who ran the command.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.approveOrDeclineProposedChange({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  eventId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  decision: 'approve',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.DecideFactorySessionApprovalDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">getDownloadLinkForFile</a>({ ...params }) -> Atlantic.SessionAttachmentLink</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A link that downloads one file a message of this session carries. It works for a few minutes; ask again for a new one.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.getDownloadLinkForFile({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  attachmentId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetDownloadLinkForFileRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">followAgentsAnswer</a>({ ...params }) -> core.Stream&lt;string&gt;</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Streams the agent’s answer as it is written, as server-sent events. Each event is named by its type, and its `data` is JSON carrying the same `type`: - `draft` (`text`): the current step’s text so far, sent first when you join mid-answer. - `text` (`offset`, `text`): more text; `offset` is where it starts in the current step’s text. - `step`: the step’s text is in the thread now (`GET /sessions/{id}`); the next text starts a new step. - `reset`: drop the current step’s text; it is written again. - `end`: the answer is finished. Comment lines (`: heartbeat`) keep the connection open. The stream closes after `end`, at once when the agent is not answering, and after a time limit; then read the session for the result.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.sessions.followAgentsAnswer({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
for await (const item of response) {
  console.log(item);
}
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FollowAgentsAnswerRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">sendMessage</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a message to the thread; the agent starts answering it at once. Follow the answer with `GET /sessions/{id}/live`. Sent while the agent is answering, the message waits in the thread with `status: queued` and the agent answers it as soon as the current answer ends. Refused when the organization’s plan allows no more work.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.sendMessage({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  body: 'body',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.SendFactorySessionMessageDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">stopAgent</a>({ ...params }) -> Atlantic.Session</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Stops the answer the agent is writing; a notice in the thread says who stopped it. Messages that waited for it stay in the thread, read with the next message. Does nothing when the agent is not answering. Pass the `turnId` you read: when that answer has ended and a newer one is running, nothing is stopped and the request is refused with `409`. Runs the session started keep going.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.stopAgent({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.StopFactorySessionDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">uploadImageForMessage</a>({ ...params }) -> Atlantic.SessionAttachment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Uploads one PNG, JPEG, WebP or GIF image of up to 3.75 MB, as the `file` field of a multipart form. Send its `id` in the `attachmentIds` of the message it goes with. What the image is is read from its bytes, whatever the request says. For any other file, or a larger one, use `POST /sessions/attachments/uploads`. Refused while you have too many files uploaded and not yet sent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.uploadImageForMessage({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  file: new ArrayBuffer(0),
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.UploadImageForMessageRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">finishUploadingFile</a>({ ...params }) -> Atlantic.SessionAttachment</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Records a file whose bytes were put with the grant from `POST /sessions/attachments/uploads`: its size and type are read from what was stored. Refused when no bytes arrived; start the upload again. Calling it again for a completed file returns the same file.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.finishUploadingFile({
  attachmentId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FinishUploadingFileRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.sessions.<a href="/src/api/resources/sessions/client/Client.ts">startUploadingFile</a>({ ...params }) -> Atlantic.SessionAttachmentUpload</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A file of any type, up to 512 MB, is uploaded in three steps: 1. Call this with the file’s name and exact size. You get the file’s `id` and an `upload` grant. 2. `PUT` the bytes to `upload.url` with every header in `upload.headers`, within a few minutes. The bytes go straight to storage, not through this API. 3. Call `POST /sessions/attachments/{attachmentId}/complete`. Then send the `id` in the `attachmentIds` of a message. A file that is never sent is deleted after a while. Refused while you have too many files uploaded and not yet sent.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.sessions.startUploadingFile({
  organizationId: '3065843a-ead4-4cbe-924c-c8ebbaaf55ee',
  name: 'name',
  bytes: 475960395.89,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.BeginFactorySessionAttachmentDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SessionsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Rules

<details><summary><code>client.rules.<a href="/src/api/resources/rules/client/Client.ts">listRules</a>({ ...params }) -> Atlantic.Rule[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rules.listRules({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRulesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.rules.<a href="/src/api/resources/rules/client/Client.ts">createRule</a>({ ...params }) -> Atlantic.Rule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A rule changes what the runs its conditions match do: it gives them instructions, merges their pull requests once checks pass (`autoMerge`), or sets the tier they start at (`capability`). It must do at least one of these. An auto-merge rule must name at least one source, label or repository, and needs an owner or admin. Repositories must be ones the organization works on.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rules.createRule({
  name: 'name',
  organizationId: '5f95a2c8-abdb-4343-afb8-945458463acf',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.CreateFactoryRuleDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.rules.<a href="/src/api/resources/rules/client/Client.ts">updateRule</a>({ ...params }) -> Atlantic.Rule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Fields you leave out keep their value; `conditions` and `requiredChecks`, when sent, replace the whole value. Changing an auto-merge rule, or turning auto-merge on, needs an owner or admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rules.updateRule({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '5f95a2c8-abdb-4343-afb8-945458463acf',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.UpdateFactoryRuleDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.rules.<a href="/src/api/resources/rules/client/Client.ts">deleteRule</a>({ ...params }) -> Atlantic.DeletedRule</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Runs that already started keep its instructions and tier; it no longer merges their pull requests. Deleting an auto-merge rule needs an owner or admin.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.rules.deleteRule({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.DeleteRuleRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RulesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Skills

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">listSkills</a>({ ...params }) -> Atlantic.Skill[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every skill the organization owns, and every skill published to the marketplace, newest first. `installation` says whether a skill is installed in this organization and enabled.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.listSkills({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListSkillsRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">createSkill</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a private skill from SKILL.md-style content: optional YAML frontmatter (`name`, `description`, `category`, `tags`, `requirements`, `sources`) followed by the instructions. Fields sent in the body win over the frontmatter, and a name is required from one or the other. The skill starts with version 1 as a draft and is installed and enabled in the organization.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.createSkill({
  metadata: {
    tags: ['tags'],
    requirements: ['repository'],
    sources: [
      {
        name: 'Writing good commit messages',
        url: 'https://example.com/guides/commit-messages',
        license: 'CC-BY-4.0',
      },
    ],
  },
  content: 'content',
  organizationId: '78805e1a-c00c-4051-bc3c-0a93c4a3b2c5',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FactorySkillContentDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">getSkill</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A skill the organization owns, or one published to the marketplace, with its versions.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.getSkill({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetSkillRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">installSkill</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Installs a marketplace skill, or one of the organization’s own, in the organization and enables it. Installing starts no work: the agent uses an enabled skill when the work calls for it. A skill that is already installed is enabled again.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.installSkill({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '78805e1a-c00c-4051-bc3c-0a93c4a3b2c5',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FactorySkillOrganizationDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">enableOrPauseInstalledSkill</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

A paused skill stays installed but the agent does not use it until it is enabled again.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.enableOrPauseInstalledSkill({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '78805e1a-c00c-4051-bc3c-0a93c4a3b2c5',
  enabled: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FactorySkillInstallationDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">addVersionToSkill</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds the next version of a skill the organization owns, as a draft. Versions never change once written: to revise a skill, add a version. Anything the body and frontmatter leave out is carried over from the previous version. Your organization’s work uses the newest version right away; other organizations keep using the newest version published to the marketplace.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.addVersionToSkill({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  body: {
    metadata: {
      tags: ['tags'],
      requirements: ['repository'],
      sources: [
        {
          name: 'Writing good commit messages',
          url: 'https://example.com/guides/commit-messages',
          license: 'CC-BY-4.0',
        },
      ],
    },
    content: 'content',
    organizationId: '78805e1a-c00c-4051-bc3c-0a93c4a3b2c5',
  },
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.AddVersionToSkillRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.skills.<a href="/src/api/resources/skills/client/Client.ts">importSkillMdFile</a>({ ...params }) -> Atlantic.Skill</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Same as creating a skill, with the file sent as `markdown`. Skills are text only: nothing in the file is run, and a skill never grants the agent a tool or a permission.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.skills.importSkillMdFile({
  metadata: {
    tags: ['tags'],
    requirements: ['repository'],
    sources: [
      {
        name: 'Writing good commit messages',
        url: 'https://example.com/guides/commit-messages',
        license: 'CC-BY-4.0',
      },
    ],
  },
  organizationId: '78805e1a-c00c-4051-bc3c-0a93c4a3b2c5',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.FactorySkillImportDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `SkillsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Wiki

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">listWikiEntries</a>({ ...params }) -> Atlantic.WikiEntryList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The entries Atlantic has learned about the organization’s repositories, from its GitHub and Linear activity and from its own runs, plus the ones people wrote. Filter, sort and page through them; by default the most recently used come first.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.listWikiEntries({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  page: 1,
  limit: 25,
  sort: 'recently_applied',
  direction: 'asc',
  search: 'search',
  repository: 'repository',
  scope: 'repository',
  kind: 'context_fact',
  source: 'github',
  status: 'active',
  runId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  ids: ['9e87fed6-5634-4f62-b06c-f71f2c14463f'],
  minConfidence: 0.41,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListWikiEntriesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">getWikiEntry</a>({ ...params }) -> Atlantic.WikiEntryDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The entry with its versions, the evidence behind it and the runs that used it. Evidence and runs are paged separately.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.getWikiEntry({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  receiptPage: 1,
  receiptLimit: 25,
  applicationPage: 1,
  applicationLimit: 25,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetWikiEntryRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">deleteWikiEntry</a>({ ...params }) -> Atlantic.WikiEntryDeleted</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Deletes the entry for good. This cannot be undone: to only stop it being used, deactivate it. The body must be `{"confirmation": "DELETE"}`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.deleteWikiEntry({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  confirmation: 'DELETE',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.DeleteFactoryWikiDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">correctWikiEntry</a>({ ...params }) -> Atlantic.WikiEntryDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Replaces an active entry’s text with yours. The entry is superseded by a new version carrying your text and rationale, which new work uses from then on.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.correctWikiEntry({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '094c5bfc-cf8b-4142-9e38-62c7123ed71b',
  canonicalText: 'canonicalText',
  rationale: 'rationale',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.CorrectFactoryWikiDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">deactivateWikiEntry</a>({ ...params }) -> Atlantic.WikiEntryDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

New work stops using the entry. It stays in the wiki, marked `deactivated`, with its history and evidence.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.deactivateWikiEntry({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '094c5bfc-cf8b-4142-9e38-62c7123ed71b',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.DeactivateFactoryWikiDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">applyWikiEntryToEveryRepository</a>({ ...params }) -> Atlantic.WikiEntryDetail</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Promotes an active repository entry to organization scope, so work in every repository uses it. If the organization already has the same entry, the evidence is added to that one. An entry that is already organization-wide is returned as it is.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.applyWikiEntryToEveryRepository({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '094c5bfc-cf8b-4142-9e38-62c7123ed71b',
  rationale: 'rationale',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.PromoteFactoryWikiDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">listRepositoryWikis</a>({ ...params }) -> Atlantic.RepositoryWikiList</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Every repository the organization’s GitHub access grants, with the state of its repository wiki: whether one was generated, is being generated, or failed.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.listRepositoryWikis({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  includeHidden: true,
  refresh: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRepositoryWikisRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">getRepositoryWiki</a>({ ...params }) -> Atlantic.RepositoryWiki</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The repository wiki with its published pages, each citing the source lines it is based on, and its latest generation.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.getRepositoryWiki({
  id: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GetRepositoryWikiRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

<details><summary><code>client.wiki.<a href="/src/api/resources/wiki/client/Client.ts">generateRepositoryWiki</a>({ ...params }) -> Atlantic.RepositoryWikiGeneration</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Starts writing the repository’s wiki, or writing it again from the latest commit. It runs in the background: follow `job.progress` with `GET /wiki/repositories/{id}`. If a generation is already under way, that one is returned instead of starting another. The repository must be one the organization’s GitHub access grants.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.wiki.generateRepositoryWiki({
  organizationId: '26760b72-ab32-40ef-bbb2-65de3b5a8a5d',
  repository: 'AUPeQNgm4/_B.JvQM1',
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.GenerateFactoryDeepWikiDto`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `WikiClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Organizations

<details><summary><code>client.organizations.<a href="/src/api/resources/organizations/client/Client.ts">listOrganizations</a>() -> Atlantic.Organization[]</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The organizations the key can act in, oldest membership first. Send an organization’s `id` as `organizationId` on the other routes.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.organizations.listOrganizations();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `OrganizationsClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Repositories

<details><summary><code>client.repositories.<a href="/src/api/resources/repositories/client/Client.ts">listRepositories</a>({ ...params }) -> Atlantic.RepositoryAccess</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

The GitHub repositories the organization’s Atlantic GitHub App installations can access, as `owner/repo`, the form `targetRepos` takes in `POST /runs`. A run can work only on a repository listed here that the organization has also selected for Atlantic in its settings. Change which repositories an installation grants on GitHub, at `manageUrl`.

</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.repositories.listRepositories({
  organizationId: '9e87fed6-5634-4f62-b06c-f71f2c14463f',
  refresh: true,
});
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `Atlantic.ListRepositoriesRequest`

</dd>
</dl>

<dl>
<dd>

**requestOptions:** `RepositoriesClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>

## Health

<details><summary><code>client.health.<a href="/src/api/resources/health/client/Client.ts">checkThatApiIsUp</a>() -> Atlantic.Health</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.health.checkThatApiIsUp();
```

</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**requestOptions:** `HealthClient.RequestOptions`

</dd>
</dl>
</dd>
</dl>

</dd>
</dl>
</details>
