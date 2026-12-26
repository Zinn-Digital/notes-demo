# notes-demo

A tiny notes app: one Node server, no dependencies. Used to show a deploy on Zinn Deploy.

```
npm start
```

The first version had a deliberate bug: `/api/stats` read a misspelled field and answered 500, so the post-deploy checks had something to catch. It is fixed in [3f1f8f1](https://github.com/Zinn-Digital/notes-demo/commit/3f1f8f1), and `/api/stats` now answers 200.
