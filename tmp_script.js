
// === DATA ===
const techs = [
  // FRONTEND
  {id:'react',cat:'frontend',icon:'⚛️',name:'React',type:'UI Library',desc:'Declarative component-based UI library by Meta. Powers Facebook, Instagram, WhatsApp Web. Uses Virtual DOM, Hooks, and Fiber reconciler.',tags:['JSX','Hooks','Virtual DOM','SPA'],tagColors:['','green','purple','orange'],link:'https://react.dev',year:2013,creator:'Jordan Walke / Meta',license:'MIT',speed:85,adoption:95,perf:80,code:`// React Functional Component with Hooks
import {useState, useEffect, useCallback} from 'react';
const Counter = ({initial=0}) => {
  const [count,setCount] = useState(initial);
  const inc = useCallback(()=>setCount(c=>c+1),[]);
  useEffect(()=>{document.title=\`Count: \${count}\`},[count]);
  return ${'<'}button onClick={inc}>Count: {count}${'<'}\/button>;
};`},
  {id:'vue',cat:'frontend',icon:'💚',name:'Vue.js',type:'Progressive Framework',desc:'Progressive framework for building UIs. Composition API, reactivity system, and Options API. Created by Evan You (ex-Google). Lightweight and approachable.',tags:['Composition API','Reactive','SFC','v-model'],tagColors:['','green','purple',''],link:'https://vuejs.org',year:2014,creator:'Evan You',license:'MIT',speed:90,adoption:80,perf:85,code:`// Vue 3 Composition API
${'<'}script setup>
import {ref, computed, onMounted} from 'vue';
const count = ref(0);
const double = computed(()=> count.value * 2);
onMounted(()=> console.log('Mounted!'));
${'<'}\/script>
${'<'}template>
  ${'<'}button @click="count++">{{ count }} (×2={{ double }})${'<'}\/button>
${'<'}\/template>`},
  {id:'angular',cat:'frontend',icon:'🅰️',name:'Angular',type:'Full Framework',desc:'Full-featured MVC framework by Google. TypeScript-first. Dependency injection, RxJS observables, NgModules. Enterprise-grade SPA framework.',tags:['TypeScript','RxJS','DI','NgModules'],tagColors:['','green','purple','orange'],link:'https://angular.dev',year:2016,creator:'Google',license:'MIT',speed:75,adoption:75,perf:80,code:`// Angular Component
@Component({
  selector: 'app-root',
  template: \`${'<'}h1>{{title | uppercase}}${'<'}\/h1>
    ${'<'}input [(ngModel)]="title">\`
})
export class AppComponent implements OnInit {
  title = 'My App';
  constructor(private svc: DataService) {}
  ngOnInit() { this.svc.load().subscribe(); }
}`},
  {id:'nextjs',cat:'frontend',icon:'▲',name:'Next.js',type:'React Framework',desc:'Full-stack React framework by Vercel. SSR, SSG, ISR, App Router, Server Components, API Routes, Edge Runtime, and Image optimization.',tags:['SSR','SSG','App Router','Edge'],tagColors:['','green','purple','orange'],link:'https://nextjs.org',year:2016,creator:'Vercel / Guillermo Rauch',license:'MIT',speed:90,adoption:90,perf:95,code:`// Next.js Server Component (App Router)
// app/page.tsx
export default async function Home() {
  const data = await fetch('https://api.example.com/data',
    {next: {revalidate: 3600}});
  const json = await data.json();
  return ${'<'}main>{json.items.map(i=>${'<'}Card key={i.id} {...i}/>)}${'<'}\/main>;
}`},
  {id:'svelte',cat:'frontend',icon:'🔶',name:'Svelte',type:'Compiler Framework',desc:'Compiler-based framework with zero runtime overhead. Compiles components to vanilla JS. Svelte 5 introduces Runes reactive primitives.',tags:['Compiler','Runes','No VDOM','Store'],tagColors:['','green','purple','orange'],link:'https://svelte.dev',year:2016,creator:'Rich Harris',license:'MIT',speed:98,adoption:55,perf:98,code:`${'<'}!-- Svelte 5 with Runes -->
${'<'}script>
  let count = $state(0);
  let double = $derived(count * 2);
${'<'}\/script>
${'<'}button onclick={()=> count++}>
  {count} → doubled: {double}
${'<'}\/button>
${'<'}style> button { font-size: 1.5rem; } ${'<'}\/style>`},
  {id:'tailwind',cat:'frontend',icon:'🌊',name:'Tailwind CSS',type:'CSS Framework',desc:'Utility-first CSS framework. JIT compiler generates only used styles. Design tokens, responsive prefixes, dark mode, and arbitrary values.',tags:['Utility-first','JIT','Design Tokens','Responsive'],tagColors:['','green','purple','orange'],link:'https://tailwindcss.com',year:2017,creator:'Adam Wathan',license:'MIT',speed:95,adoption:88,perf:95,code:`${'<'}!-- Tailwind CSS utility classes -->
${'<'}button class="
  px-6 py-3 rounded-xl font-semibold text-sm
  bg-gradient-to-r from-blue-500 to-purple-600
  text-white shadow-lg shadow-blue-500/25
  hover:scale-105 hover:shadow-xl
  active:scale-95 transition-all duration-200
  dark:ring-1 dark:ring-white/10
">Click me${'<'}\/button>`},
  {id:'typescript',cat:'frontend',icon:'🔷',name:'TypeScript',type:'Typed JavaScript',desc:'Strongly-typed superset of JavaScript by Microsoft. Generics, decorators, advanced type inference, utility types, mapped types, and conditional types.',tags:['Generics','Decorators','Static Types','ESNext'],tagColors:['','green','purple','orange'],link:'https://www.typescriptlang.org',year:2012,creator:'Anders Hejlsberg / Microsoft',license:'Apache-2.0',speed:80,adoption:92,perf:85,code:`// TypeScript Advanced Types
type DeepReadonly<T> = {
  readonly [K in keyof T]: T[K] extends object
    ? DeepReadonly<T[K]> : T[K];
};
function createStore<T extends object>(init: T) {
  const store: DeepReadonly<T> = Object.freeze({...init});
  return { get: <K extends keyof T>(k: K): T[K] => store[k] as T[K] };
}`},
  {id:'vite',cat:'frontend',icon:'⚡',name:'Vite',type:'Build Tool',desc:'Next-generation frontend build tool. Native ES modules, HMR in milliseconds, Rollup production bundler, and plugin ecosystem.',tags:['HMR','ES Modules','Rollup','Plugin API'],tagColors:['','green','purple','orange'],link:'https://vitejs.dev',year:2020,creator:'Evan You',license:'MIT',speed:99,adoption:80,perf:99},
  {id:'redux',cat:'frontend',icon:'🔮',name:'Redux Toolkit',type:'State Management',desc:'Official Redux package for simplified state management. RTK Query for data fetching, Immer for immutable updates, DevTools integration.',tags:['Flux','Immer','RTK Query','DevTools'],tagColors:['','green','purple','orange'],link:'https://redux-toolkit.js.org',year:2015,creator:'Dan Abramov',license:'MIT',speed:75,adoption:70,perf:75},
  {id:'graphql',cat:'frontend',icon:'◈',name:'GraphQL',type:'Query Language',desc:'Query language and runtime for APIs. Strongly typed schema, precise data fetching, real-time subscriptions, introspection, and fragments.',tags:['Schema','Subscriptions','Introspection','Apollo'],tagColors:['','green','purple','orange'],link:'https://graphql.org',year:2015,creator:'Meta (Lee Byron)',license:'MIT',speed:82,adoption:68,perf:82,code:`# GraphQL Schema + Query
type User { id: ID!, name: String!, posts: [Post!]! }
type Post { id: ID!, title: String!, author: User! }
type Query { user(id: ID!): User, posts: [Post!]! }
type Mutation { createPost(title: String!): Post! }
type Subscription { postAdded: Post! }
# Client Query
query GetUser($id: ID!) {
  user(id: $id) { name, posts { title } }
}`},
  {id:'webpack',cat:'frontend',icon:'📦',name:'Webpack',type:'Module Bundler',desc:'Module bundler for JavaScript. Code splitting, tree shaking, loaders for any file type, HMR, and extensive plugin system.',tags:['Code Splitting','Tree Shaking','Loaders','HMR'],tagColors:['','green','purple','orange'],link:'https://webpack.js.org',year:2012,creator:'Tobias Koppers',license:'MIT',speed:60,adoption:75,perf:65},
  {id:'webassembly',cat:'frontend',icon:'🔩',name:'WebAssembly',type:'Binary Format',desc:'Low-level binary format for web. Near-native performance in browser. Compile C/C++/Rust/Go to WASM. Used in Figma, AutoCAD, video codecs.',tags:['Binary','Near-native','WASI','Emscripten'],tagColors:['','green','purple','orange'],link:'https://webassembly.org',year:2017,creator:'W3C / Mozilla / Google / Apple / Microsoft',license:'Open',speed:97,adoption:45,perf:97,code:`// Rust → WebAssembly
#[wasm_bindgen]
pub fn fibonacci(n: u32) -> u32 {
    match n { 0=>0, 1=>1, _=>fibonacci(n-1)+fibonacci(n-2) }
}
// JavaScript caller
const wasm = await import('./pkg/my_wasm');
console.log(wasm.fibonacci(40)); // blazing fast!`},

  // BACKEND
  {id:'nodejs',cat:'backend',icon:'🟢',name:'Node.js',type:'JS Runtime',desc:'V8-powered JavaScript runtime for servers. Event loop, non-blocking I/O, libuv, npm ecosystem (3M+ packages), and worker threads.',tags:['Event Loop','V8','npm','libuv'],tagColors:['','green','purple','orange'],link:'https://nodejs.org',year:2009,creator:'Ryan Dahl',license:'MIT',speed:88,adoption:90,perf:82,code:`// Node.js HTTP Server + Streams
const http = require('http');
const {pipeline} = require('stream/promises');
const zlib = require('zlib');
const server = http.createServer(async (req, res) => {
  res.setHeader('Content-Encoding','gzip');
  await pipeline(
    fs.createReadStream('./large-file.txt'),
    zlib.createGzip(),
    res
  );
});
server.listen(3000);`},
  {id:'express',cat:'backend',icon:'🚀',name:'Express.js',type:'Web Framework',desc:'Minimalist web framework for Node.js. Middleware pipeline, routing, template engines, and foundation for countless frameworks.',tags:['Middleware','Routing','REST','MVC'],tagColors:['','green','purple','orange'],link:'https://expressjs.com',year:2010,creator:'TJ Holowaychuk',license:'MIT',speed:88,adoption:85,perf:82,code:`// Express.js REST API with Middleware
const express = require('express');
const app = express();
app.use(express.json());
app.use(rateLimiter());
app.use(authenticate);
app.get('/users/:id', async (req, res) => {
  const user = await User.findById(req.params.id)
    .populate('posts').lean();
  if (!user) return res.status(404).json({error:'Not found'});
  res.json(user);
});
app.listen(5000);`},
  {id:'fastify',cat:'backend',icon:'🎯',name:'Fastify',type:'Node.js Framework',desc:'Highly performant Node.js web framework. JSON Schema validation, plugin system, 78k req/sec, TypeScript support, and OpenAPI generation.',tags:['JSON Schema','Plugins','High Perf','TypeScript'],tagColors:['','green','purple','orange'],link:'https://fastify.dev',year:2016,creator:'Matteo Collina / Tomas Della Vedova',license:'MIT',speed:95,adoption:50,perf:95},
  {id:'nestjs',cat:'backend',icon:'🐈',name:'NestJS',type:'Node.js Framework',desc:'Progressive Node.js framework. Angular-inspired decorators, dependency injection, modular architecture, microservices, and GraphQL support.',tags:['Decorators','DI','Modular','Microservices'],tagColors:['','green','purple','orange'],link:'https://nestjs.com',year:2017,creator:'Kamil Mysliwiec',license:'MIT',speed:80,adoption:65,perf:82},
  {id:'django',cat:'backend',icon:'🐍',name:'Django',type:'Python Framework',desc:"Full-featured Python web framework. ORM, admin panel, authentication, forms, migrations, security, and the \"batteries included\" philosophy.",tags:['ORM','Admin','MTV','Batteries'],tagColors:['','green','purple','orange'],link:'https://www.djangoproject.com',year:2005,creator:'Adrian Holovaty / Simon Willison',license:'BSD',speed:70,adoption:78,perf:72,code:`# Django REST Framework API
from rest_framework import viewsets, filters
from django.db.models import Prefetch
class UserViewSet(viewsets.ModelViewSet):
    serializer_class = UserSerializer
    filter_backends = [filters.SearchFilter, filters.OrderingFilter]
    search_fields = ['email','username']
    def get_queryset(self):
        return User.objects.prefetch_related(
            Prefetch('posts', Post.objects.only('title','created'))
        ).select_related('profile')`},
  {id:'fastapi',cat:'backend',icon:'⚡',name:'FastAPI',type:'Python Framework',desc:'Modern Python web framework. Auto OpenAPI docs, Pydantic validation, async support, dependency injection, and lightning-fast performance.',tags:['Pydantic','Async','OpenAPI','DI'],tagColors:['','green','purple','orange'],link:'https://fastapi.tiangolo.com',year:2018,creator:'Sebastián Ramírez',license:'MIT',speed:92,adoption:70,perf:90,code:`# FastAPI with Pydantic + Async
from fastapi import FastAPI, Depends, HTTPException
from pydantic import BaseModel
app = FastAPI()
class UserCreate(BaseModel):
    email: str; name: str; age: int
@app.post("/users", response_model=UserResponse, status_code=201)
async def create_user(user: UserCreate, db: AsyncSession=Depends(get_db)):
    existing = await db.execute(select(User).where(User.email==user.email))
    if existing.scalar(): raise HTTPException(409, "Email taken")
    return await db.scalar(insert(User).values(**user.dict()).returning(User))`},
  {id:'spring',cat:'backend',icon:'🍃',name:'Spring Boot',type:'Java Framework',desc:'Enterprise Java framework by VMware. Auto-configuration, Spring Security, JPA/Hibernate, Actuator, WebFlux reactive, and GraalVM native.',tags:['Auto-config','Security','JPA','WebFlux'],tagColors:['','green','purple','orange'],link:'https://spring.io',year:2003,creator:'Rod Johnson / VMware',license:'Apache-2.0',speed:72,adoption:80,perf:85,code:`// Spring Boot REST Controller
@RestController @RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {
    private final UserService userService;
    @GetMapping("/{id}")
    public ResponseEntity<UserDTO> getUser(@PathVariable Long id) {
        return userService.findById(id)
            .map(ResponseEntity::ok)
            .orElseThrow(()->new ResourceNotFoundException("User",id));
    }
    @PostMapping @Validated
    public ResponseEntity<UserDTO> create(@RequestBody @Valid CreateUserRequest req) {
        return ResponseEntity.status(201).body(userService.create(req));
    }
}`},
  {id:'golang',cat:'backend',icon:'🐹',name:'Go (Backend)',type:'Systems Language',desc:'Google\'s Go for high-performance backends. Goroutines, channels, built-in HTTP server, compiled binaries, and minimal memory footprint.',tags:['Goroutines','Channels','Compiled','GC'],tagColors:['','green','purple','orange'],link:'https://go.dev',year:2009,creator:'Rob Pike / Ken Thompson / Google',license:'BSD',speed:97,adoption:72,perf:97,code:`// Go HTTP server with goroutines
package main
import (
    "encoding/json"; "net/http"; "sync"
)
type Store struct { mu sync.RWMutex; data map[string]any }
func (s *Store) Get(w http.ResponseWriter, r *http.Request) {
    key := r.URL.Query().Get("key")
    s.mu.RLock(); v := s.data[key]; s.mu.RUnlock()
    json.NewEncoder(w).Encode(map[string]any{"key":key,"val":v})
}
func main() {
    store := &Store{data: make(map[string]any)}
    http.HandleFunc("/get", store.Get)
    http.ListenAndServe(":8080", nil)
}`},
  {id:'rust',cat:'backend',icon:'🦀',name:'Rust (Backend)',type:'Systems Language',desc:'Memory-safe systems language without GC. Ownership model, zero-cost abstractions, Tokio async runtime, Axum/Actix web frameworks.',tags:['Ownership','Zero-cost','Tokio','WASM'],tagColors:['','green','purple','orange'],link:'https://www.rust-lang.org',year:2015,creator:'Graydon Hoare / Mozilla',license:'MIT/Apache',speed:99,adoption:45,perf:99,code:`// Rust Axum web server
use axum::{Router, routing::get, extract::Path, Json};
use serde::{Deserialize, Serialize};
#[derive(Serialize)]
struct User { id: u64, name: String }
async fn get_user(Path(id): Path<u64>) -> Json<User> {
    Json(User { id, name: format!("User {id}") })
}
#[tokio::main]
async fn main() {
    let app = Router::new().route("/users/:id", get(get_user));
    let listener = tokio::net::TcpListener::bind("0.0.0.0:3000").await.unwrap();
    axum::serve(listener, app).await.unwrap();
}`},
  {id:'kafka',cat:'backend',icon:'📨',name:'Apache Kafka',type:'Event Streaming',desc:'Distributed event streaming platform. Log-based pub/sub, 1M+ msg/sec, stream processing with Kafka Streams, and exactly-once semantics.',tags:['Pub/Sub','Log','Partitions','Exactly-once'],tagColors:['','green','purple','orange'],link:'https://kafka.apache.org',year:2011,creator:'LinkedIn / Apache',license:'Apache-2.0',speed:95,adoption:68,perf:96},
  {id:'rabbitmq',cat:'backend',icon:'🐰',name:'RabbitMQ',type:'Message Broker',desc:'AMQP message broker. Queues, exchanges, routing, dead-letter queues, TTL, acknowledgments, and clustering support.',tags:['AMQP','Queues','Exchanges','Ack'],tagColors:['','green','purple','orange'],link:'https://www.rabbitmq.com',year:2007,creator:'Rabbit Technologies / VMware',license:'MPL',speed:88,adoption:65,perf:85},

  // DATABASES
  {id:'mongodb',cat:'database',icon:'🍃',name:'MongoDB',type:'Document DB',desc:'Leading document-oriented NoSQL database. BSON documents, aggregation pipeline, Atlas cloud, sharding, transactions, and change streams.',tags:['BSON','Aggregation','Atlas','Sharding'],tagColors:['','green','purple','orange'],link:'https://www.mongodb.com',year:2009,creator:'10gen / MongoDB Inc.',license:'SSPL',speed:85,adoption:80,perf:83,code:`// MongoDB Aggregation Pipeline
db.orders.aggregate([
  { $match: { status: "shipped", total: { $gte: 100 } } },
  { $lookup: { from:"users",localField:"userId",
               foreignField:"_id", as:"user" }},
  { $unwind: "$user" },
  { $group: { _id: "$user.country",
    totalRevenue: { $sum: "$total" },
    orderCount:   { $sum: 1 } }},
  { $sort: { totalRevenue: -1 } },
  { $limit: 10 }
])`},
  {id:'postgres',cat:'database',icon:'🐘',name:'PostgreSQL',type:'Relational DB',desc:'World\'s most advanced open-source RDBMS. JSONB, full-text search, partitioning, logical replication, PostGIS, and PL/pgSQL stored procedures.',tags:['ACID','JSONB','PostGIS','Partitioning'],tagColors:['','green','purple','orange'],link:'https://www.postgresql.org',year:1986,creator:'Michael Stonebraker / Berkeley',license:'PostgreSQL',speed:82,adoption:85,perf:90,code:`-- PostgreSQL Advanced Query
WITH revenue_cte AS (
  SELECT u.id, u.email,
    SUM(o.total) FILTER (WHERE o.created > NOW()-'30 days'::interval) AS monthly,
    RANK() OVER (PARTITION BY u.country ORDER BY SUM(o.total) DESC) AS rank
  FROM users u JOIN orders o ON o.user_id=u.id
  GROUP BY u.id, u.email, u.country
)
SELECT * FROM revenue_cte WHERE rank <= 10
ORDER BY monthly DESC NULLS LAST;
-- Create GIN index for JSONB
CREATE INDEX idx_data ON products USING GIN(metadata jsonb_path_ops);`},
  {id:'mysql',cat:'database',icon:'🐬',name:'MySQL',type:'Relational DB',desc:'Most popular open-source relational database. InnoDB engine, ACID compliance, replication, JSON columns, window functions, and Group Replication.',tags:['InnoDB','ACID','Replication','JSON'],tagColors:['','green','purple','orange'],link:'https://www.mysql.com',year:1995,creator:'Michael Widenius / MySQL AB',license:'GPL/Commercial',speed:85,adoption:82,perf:85},
  {id:'redis',cat:'database',icon:'🔴',name:'Redis',type:'In-Memory Store',desc:'In-memory data structure store. Strings, hashes, lists, sets, sorted sets, streams, pub/sub, Lua scripting, persistence, and Redis Stack.',tags:['In-Memory','Pub/Sub','Streams','Lua'],tagColors:['','green','purple','orange'],link:'https://redis.io',year:2009,creator:'Salvatore Sanfilippo',license:'RSAL',speed:99,adoption:78,perf:99,code:`// Redis with Node.js (ioredis)
const redis = new Redis({ host:'localhost', port:6379 });
// Atomic increment with pipeline
const pipe = redis.pipeline();
pipe.incr('page:views');
pipe.expire('page:views', 86400);
pipe.zadd('leaderboard', Date.now(), userId);
const results = await pipe.exec();
// Sorted set range query
const topUsers = await redis.zrevrangebyscore(
  'leaderboard', '+inf', '-inf', 'WITHSCORES', 'LIMIT', 0, 10
);`},
  {id:'elasticsearch',cat:'database',icon:'🔍',name:'Elasticsearch',type:'Search Engine',desc:'Distributed search and analytics engine. Inverted index, BM25 scoring, aggregations, geo-search, ML features, and ELK stack integration.',tags:['Lucene','Inverted Index','Aggregations','ELK'],tagColors:['','green','purple','orange'],link:'https://www.elastic.co',year:2010,creator:'Shay Banon / Elastic',license:'Elastic/SSPL',speed:88,adoption:70,perf:88},
  {id:'cassandra',cat:'database',icon:'👁️',name:'Apache Cassandra',type:'Wide-Column DB',desc:'Highly scalable distributed NoSQL DB. CQL, masterless architecture, tunable consistency, linear scalability, and time-series optimization.',tags:['CQL','Masterless','Tunable','Wide-Column'],tagColors:['','green','purple','orange'],link:'https://cassandra.apache.org',year:2008,creator:'Avinash Lakshman / Facebook',license:'Apache-2.0',speed:92,adoption:50,perf:94},
  {id:'neo4j',cat:'database',icon:'🕸️',name:'Neo4j',type:'Graph DB',desc:'Leading graph database. Cypher query language, native graph storage, ACID transactions, graph algorithms library, and knowledge graphs.',tags:['Cypher','Graph','Algorithms','ACID'],tagColors:['','green','purple','orange'],link:'https://neo4j.com',year:2007,creator:'Emil Eifrem',license:'GPL/Commercial',speed:80,adoption:40,perf:88,code:`// Cypher Query Language (Neo4j)
// Find friends of friends who like same movies
MATCH (me:User {name: "Alice"})-[:FRIENDS_WITH]->(friend)
      -[:FRIENDS_WITH]->(fof:User)
WHERE NOT (me)-[:FRIENDS_WITH]->(fof)
AND EXISTS {
  MATCH (me)-[:LIKED]->(m:Movie)<-[:LIKED]-(fof)
}
RETURN fof.name, count(*) AS sharedMovies
ORDER BY sharedMovies DESC LIMIT 10`},
  {id:'supabase',cat:'database',icon:'⚡',name:'Supabase',type:'BaaS / Postgres',desc:'Open-source Firebase alternative built on PostgreSQL. Realtime subscriptions, Auth, Storage, Edge Functions, and auto-generated REST/GraphQL APIs.',tags:['Postgres','Realtime','Auth','Storage'],tagColors:['','green','purple','orange'],link:'https://supabase.com',year:2020,creator:'Paul Copplestone',license:'Apache-2.0',speed:88,adoption:62,perf:88},

  // DEVOPS
  {id:'docker',cat:'devops',icon:'🐳',name:'Docker',type:'Containerization',desc:'Container platform for packaging apps with dependencies. Images, layers, Dockerfile, multi-stage builds, Docker Compose, and container registries.',tags:['Containers','Dockerfile','Compose','OCI'],tagColors:['','green','purple','orange'],link:'https://www.docker.com',year:2013,creator:'Solomon Hykes / dotCloud',license:'Apache-2.0',speed:90,adoption:92,perf:88,code:`# Dockerfile — Multi-stage build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
FROM node:20-alpine AS runner
WORKDIR /app
RUN addgroup -S app && adduser -S app -G app
COPY --from=builder --chown=app:app /app/dist ./dist
COPY --from=builder --chown=app:app /app/node_modules ./node_modules
USER app
EXPOSE 3000
HEALTHCHECK --interval=30s CMD wget -qO- localhost:3000/health || exit 1
CMD ["node","dist/server.js"]`},
  {id:'kubernetes',cat:'devops',icon:'☸️',name:'Kubernetes',type:'Orchestration',desc:'Container orchestration system by Google. Pods, Deployments, Services, Ingress, ConfigMaps, HPA, RBAC, and cloud-native ecosystem.',tags:['Pods','Deployments','HPA','RBAC'],tagColors:['','green','purple','orange'],link:'https://kubernetes.io',year:2014,creator:'Google / CNCF',license:'Apache-2.0',speed:85,adoption:78,perf:90,code:`# Kubernetes Deployment YAML
apiVersion: apps/v1
kind: Deployment
metadata: { name: api-server }
spec:
  replicas: 3
  selector: { matchLabels: { app: api } }
  template:
    metadata: { labels: { app: api } }
    spec:
      containers:
        - name: api
          image: myapp:v2.1.0
          resources:
            requests: { cpu: "100m", memory: "128Mi" }
            limits:   { cpu: "500m", memory: "512Mi" }
          livenessProbe: { httpGet: { path: /health, port: 3000 } }
          envFrom: [ { secretRef: { name: app-secrets } } ]`},
  {id:'terraform',cat:'devops',icon:'🏗️',name:'Terraform',type:'IaC',desc:'Infrastructure as Code by HashiCorp. HCL declarative language, state management, provider ecosystem (AWS/GCP/Azure), and Terraform Cloud.',tags:['HCL','State','Providers','Modules'],tagColors:['','green','purple','orange'],link:'https://www.terraform.io',year:2014,creator:'Mitchell Hashimoto / HashiCorp',license:'BUSL',speed:75,adoption:80,perf:85,code:`# Terraform AWS ECS Fargate
resource "aws_ecs_service" "api" {
  name            = "api-service"
  cluster         = aws_ecs_cluster.main.id
  task_definition = aws_ecs_task_definition.api.arn
  desired_count   = 3
  launch_type     = "FARGATE"
  network_configuration {
    subnets          = var.private_subnets
    security_groups  = [aws_security_group.api.id]
    assign_public_ip = false
  }
  load_balancer {
    target_group_arn = aws_lb_target_group.api.arn
    container_name   = "api"
    container_port   = 3000
  }
}`},
  {id:'githubactions',cat:'devops',icon:'⚙️',name:'GitHub Actions',type:'CI/CD',desc:'Native GitHub CI/CD. YAML workflows, matrix builds, reusable workflows, OpenID Connect for cloud auth, environments, and 20k+ marketplace actions.',tags:['YAML','Matrix','OIDC','Marketplace'],tagColors:['','green','purple','orange'],link:'https://github.com/features/actions',year:2018,creator:'GitHub / Microsoft',license:'Proprietary',speed:85,adoption:85,perf:82,code:`# GitHub Actions CI/CD Pipeline
name: CI/CD
on: [push, pull_request]
jobs:
  test-build-deploy:
    runs-on: ubuntu-latest
    strategy:
      matrix: { node: [18, 20] }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: \${{ matrix.node }}, cache: npm }
      - run: npm ci && npm test && npm run build
      - if: github.ref == 'refs/heads/main'
        uses: aws-actions/amazon-ecr-login@v2
      - run: docker build -t myapp . && docker push $ECR_REGISTRY/myapp:$GITHUB_SHA`},
  {id:'ansible',cat:'devops',icon:'🤖',name:'Ansible',type:'Config Management',desc:'Agentless IT automation. YAML playbooks, roles, inventory, Jinja2 templating, idempotent tasks, and 10k+ modules for any infrastructure.',tags:['Agentless','Playbooks','Roles','Idempotent'],tagColors:['','green','purple','orange'],link:'https://www.ansible.com',year:2012,creator:'Michael DeHaan / Red Hat',license:'GPL-3.0',speed:70,adoption:72,perf:70},
  {id:'prometheus',cat:'devops',icon:'📊',name:'Prometheus + Grafana',type:'Monitoring',desc:'Time-series metrics database with PromQL query language, paired with Grafana for visualization, alerting, and dashboards. CNCF graduated.',tags:['PromQL','Time-series','Alertmanager','Exporters'],tagColors:['','green','purple','orange'],link:'https://prometheus.io',year:2012,creator:'Matt T. Proud / Julius Volz / SoundCloud',license:'Apache-2.0',speed:90,adoption:75,perf:90},

  // LANGUAGES
  {id:'python',cat:'language',icon:'🐍',name:'Python',type:'Language',desc:'Most popular programming language. Simple syntax, dynamic typing, vast stdlib, NumPy/PyTorch ecosystem, async/await, and CPython/PyPy runtimes.',tags:['Dynamic','GIL','Async','DataSci'],tagColors:['','green','purple','orange'],link:'https://www.python.org',year:1991,creator:'Guido van Rossum',license:'PSF',speed:60,adoption:98,perf:55,code:`# Python — async, dataclasses, type hints
from dataclasses import dataclass, field
from typing import AsyncIterator
import asyncio, aiohttp

@dataclass
class ApiClient:
    base_url: str
    session: aiohttp.ClientSession = field(init=False)
    async def __aenter__(self):
        self.session = aiohttp.ClientSession(); return self
    async def __aexit__(self, *_): await self.session.close()
    async def stream_users(self) -> AsyncIterator[dict]:
        async with self.session.get(f"{self.base_url}/users") as r:
            async for line in r.content: yield json.loads(line)`},
  {id:'javascript',cat:'language',icon:'🟡',name:'JavaScript',type:'Language',desc:'The language of the web. Event-driven, prototype-based, ES2024 features: decorators, pattern matching, temporal API, Records & Tuples.',tags:['ES2024','Prototype','Async','V8'],tagColors:['','green','purple','orange'],link:'https://developer.mozilla.org',year:1995,creator:'Brendan Eich / Netscape',license:'Open',speed:85,adoption:99,perf:80},
  {id:'java',cat:'language',icon:'☕',name:'Java',type:'Language',desc:'Write once, run anywhere. JVM, JIT compilation, GC (ZGC/G1GC), Project Loom virtual threads, Panama foreign API, Records, sealed classes.',tags:['JVM','Virtual Threads','Records','GC'],tagColors:['','green','purple','orange'],link:'https://www.java.com',year:1995,creator:'James Gosling / Sun Microsystems',license:'GPL-2.0',speed:85,adoption:80,perf:88},
  {id:'cpp',cat:'language',icon:'⚙️',name:'C++',type:'Language',desc:'Systems programming language with zero-overhead abstractions. C++23, move semantics, smart pointers, templates, STL, RAII, and concurrency.',tags:['RAII','Templates','Move Semantics','STL'],tagColors:['','green','purple','orange'],link:'https://isocpp.org',year:1985,creator:'Bjarne Stroustrup / Bell Labs',license:'Open Standard',speed:99,adoption:65,perf:99,code:`// C++23 — Ranges, Concepts, Coroutines
#include <ranges>
#include <coroutine>
template<std::ranges::input_range R>
  requires std::integral<std::ranges::range_value_t<R>>
auto sum_even(R&& range) {
    return range
        | std::views::filter([](auto x){ return x%2==0; })
        | std::views::transform([](auto x){ return x*x; })
        | std::ranges::fold_left(0, std::plus<>{});
}
int main() {
    auto v = {1,2,3,4,5,6,7,8,9,10};
    std::cout << sum_even(v); // 220
}`},
  {id:'csharp',cat:'language',icon:'💜',name:'C#',type:'Language',desc:'Microsoft\'s versatile language. LINQ, async/await model, nullable reference types, .NET 8, Blazor WebAssembly, MAUI cross-platform, and source generators.',tags:['LINQ','Async','Nullable','MAUI'],tagColors:['','green','purple','orange'],link:'https://dotnet.microsoft.com',year:2000,creator:'Anders Hejlsberg / Microsoft',license:'MIT',speed:88,adoption:72,perf:90},
  {id:'swift',cat:'language',icon:'🦅',name:'Swift',type:'Language',desc:'Apple\'s system language. Value types, protocol-oriented, Swift concurrency (actors, async/await), Swift macros, and Swift on Server.',tags:['Actors','Protocols','ValueTypes','LLVM'],tagColors:['','green','purple','orange'],link:'https://www.swift.org',year:2014,creator:'Chris Lattner / Apple',license:'Apache-2.0',speed:95,adoption:55,perf:96},
  {id:'kotlin',cat:'language',icon:'🟣',name:'Kotlin',type:'Language',desc:'Modern JVM language by JetBrains. Null safety, coroutines, extension functions, data classes, sealed classes, and Kotlin Multiplatform.',tags:['Null Safety','Coroutines','KMP','Data Classes'],tagColors:['','green','purple','orange'],link:'https://kotlinlang.org',year:2011,creator:'JetBrains',license:'Apache-2.0',speed:88,adoption:60,perf:88},
  {id:'rustlang',cat:'language',icon:'🦀',name:'Rust',type:'Language',desc:'Memory safety without GC. Ownership system eliminates data races. Used in Linux kernel, Android, Chromium, Windows, npm, and Meta.',tags:['Ownership','Borrow Checker','No GC','Safe'],tagColors:['','green','purple','orange'],link:'https://www.rust-lang.org',year:2015,creator:'Graydon Hoare / Mozilla Research',license:'MIT/Apache',speed:99,adoption:45,perf:99},
  {id:'golang2',cat:'language',icon:'🐹',name:'Go',type:'Language',desc:'Compiled, concurrent, garbage-collected language by Google. Goroutines cost ~2KB vs threads, fast compile times, simple syntax, and static binaries.',tags:['Goroutines','GC','Compiled','Simple'],tagColors:['','green','purple','orange'],link:'https://go.dev',year:2009,creator:'Rob Pike / Ken Thompson / Robert Griesemer',license:'BSD',speed:97,adoption:65,perf:95},

  // AI / ML
  {id:'pytorch',cat:'ai',icon:'🔥',name:'PyTorch',type:'Deep Learning',desc:'Dynamic neural network framework. Autograd, TorchScript, ONNX export, Distributed training, TorchDynamo compiler, and Metal backend for Apple.',tags:['Autograd','CUDA','TorchScript','Distributed'],tagColors:['','green','purple','orange'],link:'https://pytorch.org',year:2016,creator:'Meta AI Research',license:'BSD',speed:90,adoption:85,perf:90,code:`# PyTorch Transformer from scratch
import torch, torch.nn as nn
class MultiHeadAttention(nn.Module):
    def __init__(self, d_model, heads):
        super().__init__()
        self.heads=heads; self.d_k=d_model//heads
        self.qkv = nn.Linear(d_model, 3*d_model)
        self.out = nn.Linear(d_model, d_model)
    def forward(self, x):
        B,T,C = x.shape
        qkv = self.qkv(x).reshape(B,T,3,self.heads,self.d_k).permute(2,0,3,1,4)
        q,k,v = qkv.unbind(0)
        scale = self.d_k**-0.5
        attn = (q @ k.transpose(-2,-1)*scale).softmax(-1)
        return self.out((attn @ v).transpose(1,2).reshape(B,T,C))`},
  {id:'tensorflow',cat:'ai',icon:'🧠',name:'TensorFlow',type:'Deep Learning',desc:'Google\'s ML platform. Keras high-level API, TF Lite for mobile, TF.js for browser, TFX ML pipelines, TensorBoard, and XLA compiler.',tags:['Keras','XLA','TFLite','TPU'],tagColors:['','green','purple','orange'],link:'https://www.tensorflow.org',year:2015,creator:'Google Brain',license:'Apache-2.0',speed:88,adoption:82,perf:90},
  {id:'langchain',cat:'ai',icon:'🔗',name:'LangChain',type:'LLM Framework',desc:'Framework for LLM applications. Chains, agents, RAG, vector stores, prompt templates, memory, callbacks, and LangSmith observability.',tags:['RAG','Agents','Chains','Vector Stores'],tagColors:['','green','purple','orange'],link:'https://www.langchain.com',year:2022,creator:'Harrison Chase',license:'MIT',speed:70,adoption:72,perf:70},
  {id:'huggingface',cat:'ai',icon:'🤗',name:'HuggingFace',type:'ML Hub',desc:'ML model hub with 500k+ models. Transformers library, Datasets, Diffusers for image gen, PEFT for fine-tuning, and Inference API.',tags:['Transformers','Hub','PEFT','Diffusers'],tagColors:['','green','purple','orange'],link:'https://huggingface.co',year:2016,creator:'Clément Delangue / Julien Chaumond',license:'Apache-2.0',speed:80,adoption:88,perf:85},

  // CLOUD
  {id:'aws',cat:'cloud',icon:'☁️',name:'Amazon Web Services',type:'Cloud Platform',desc:'World\'s largest cloud platform. 200+ services: EC2, S3, Lambda, RDS, DynamoDB, EKS, SageMaker, CloudFront CDN, and Route 53.',tags:['EC2','Lambda','S3','EKS'],tagColors:['','green','purple','orange'],link:'https://aws.amazon.com',year:2006,creator:'Amazon',license:'Commercial',speed:92,adoption:95,perf:92},
  {id:'gcp',cat:'cloud',icon:'🔵',name:'Google Cloud Platform',type:'Cloud Platform',desc:'Google\'s cloud: BigQuery analytics, GKE, Vertex AI, Cloud Run serverless, Spanner globally distributed DB, Firebase, and Pub/Sub.',tags:['BigQuery','GKE','Vertex AI','Cloud Run'],tagColors:['','green','purple','orange'],link:'https://cloud.google.com',year:2008,creator:'Google',license:'Commercial',speed:92,adoption:80,perf:92},
  {id:'azure',cat:'cloud',icon:'🟦',name:'Microsoft Azure',type:'Cloud Platform',desc:'Microsoft\'s cloud: AKS, Azure Functions, Cosmos DB, Azure AI, Active Directory, GitHub Actions integration, and 1000+ services.',tags:['AKS','Functions','CosmosDB','AD'],tagColors:['','green','purple','orange'],link:'https://azure.microsoft.com',year:2010,creator:'Microsoft',license:'Commercial',speed:90,adoption:82,perf:90},
  {id:'vercel',cat:'cloud',icon:'▲',name:'Vercel',type:'Frontend Cloud',desc:'Edge-first deployment platform. Zero-config Next.js deployments, Edge Functions, Image Optimization, Analytics, and global CDN with 250ms TTFB.',tags:['Edge Functions','CDN','Next.js','ISR'],tagColors:['','green','purple','orange'],link:'https://vercel.com',year:2015,creator:'Guillermo Rauch',license:'Commercial',speed:95,adoption:72,perf:96},

  // SECURITY
  {id:'owasp',cat:'security',icon:'🛡️',name:'OWASP Top 10',type:'Security Standard',desc:'Open Web Application Security Project top vulnerability list. Injection, XSS, IDOR, SSRF, Supply Chain attacks, and secure coding guidelines.',tags:['OWASP','XSS','Injection','CVE'],tagColors:['','green','purple','orange'],link:'https://owasp.org',year:2001,creator:'OWASP Foundation',license:'CC BY-SA',speed:0,adoption:90,perf:0},
  {id:'jwt',cat:'security',icon:'🔑',name:'JWT / OAuth 2.0 / OIDC',type:'Auth Standards',desc:'JSON Web Tokens for stateless auth, OAuth 2.0 authorization framework, and OpenID Connect for identity. PKCE flow for SPAs.',tags:['JWT','OAuth2','OIDC','PKCE'],tagColors:['','green','purple','orange'],link:'https://jwt.io',year:2010,creator:'IETF',license:'RFC',speed:90,adoption:88,perf:88,code:`// JWT + Refresh Token pattern
const signTokens = (payload) => ({
  access: jwt.sign(payload, process.env.JWT_SECRET,
    { expiresIn: '15m', algorithm: 'RS256' }),
  refresh: jwt.sign({ sub: payload.sub },
    process.env.REFRESH_SECRET, { expiresIn: '7d' })
});
// Middleware
const auth = (req,res,next) => {
  const token = req.headers.authorization?.split(' ')[1];
  try { req.user = jwt.verify(token, process.env.JWT_PUBLIC_KEY); next(); }
  catch(e) { res.status(401).json({ error: 'Unauthorized' }); }
};`},
  {id:'https',cat:'security',icon:'🔒',name:'HTTPS / TLS 1.3',type:'Transport Security',desc:'TLS 1.3 with 0-RTT resumption, forward secrecy via ECDHE, ChaCha20-Poly1305 cipher, certificate transparency, and HSTS preloading.',tags:['TLS 1.3','ECDHE','HSTS','CT Logs'],tagColors:['','green','purple','orange'],link:'https://www.ietf.org/rfc/rfc8446.txt',year:2018,creator:'IETF',license:'RFC',speed:95,adoption:95,perf:95},
  {id:'zerotrust',cat:'security',icon:'🚫',name:'Zero Trust Architecture',type:'Security Model',desc:'Never trust, always verify. mTLS, micro-segmentation, device attestation, SPIFFE/SPIRE identity, BeyondCorp model, and service mesh security.',tags:['mTLS','SPIFFE','BeyondCorp','DevSecOps'],tagColors:['','green','purple','orange'],link:'https://www.nist.gov/publications/zero-trust-architecture',year:2010,creator:'John Kindervag / Forrester',license:'Open',speed:85,adoption:60,perf:85},

  // NETWORKING
  {id:'http3',cat:'network',icon:'🌐',name:'HTTP/3 + QUIC',type:'Protocol',desc:'HTTP/3 built on UDP-based QUIC protocol. Multiplexing without head-of-line blocking, 0-RTT connection setup, connection migration, and built-in TLS.',tags:['QUIC','UDP','Multiplexing','0-RTT'],tagColors:['','green','purple','orange'],link:'https://quicwg.org',year:2022,creator:'Google / IETF',license:'RFC',speed:98,adoption:55,perf:98},
  {id:'websockets',cat:'network',icon:'🔌',name:'WebSockets + SSE',type:'Realtime Protocol',desc:'Full-duplex persistent connections over TCP. RFC 6455, subprotocols, binary frames; SSE for server-push streams over plain HTTP.',tags:['Full-Duplex','RFC 6455','Binary','SSE'],tagColors:['','green','purple','orange'],link:'https://websockets.spec.whatwg.org',year:2011,creator:'IETF / WHATWG',license:'RFC',speed:92,adoption:78,perf:90,code:`// Node.js WebSocket server (ws library)
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });
const rooms = new Map();
wss.on('connection', (ws, req) => {
  const room = new URL(req.url,'http://x').searchParams.get('room');
  if(!rooms.has(room)) rooms.set(room, new Set());
  rooms.get(room).add(ws);
  ws.on('message', (msg) => {
    rooms.get(room).forEach(client => {
      if(client !== ws && client.readyState === WebSocket.OPEN)
        client.send(msg, { binary: Buffer.isBuffer(msg) });
    });
  });
  ws.on('close', () => rooms.get(room).delete(ws));
});`},
  {id:'grpc',cat:'network',icon:'📡',name:'gRPC + Protocol Buffers',type:'RPC Framework',desc:'High-performance RPC framework by Google. Protocol Buffers for efficient binary serialization, bidirectional streaming, and multi-language codegen.',tags:['Protobuf','Streaming','HTTP/2','Codegen'],tagColors:['','green','purple','orange'],link:'https://grpc.io',year:2015,creator:'Google',license:'Apache-2.0',speed:95,adoption:65,perf:96,code:`// Protocol Buffer definition + gRPC
syntax = "proto3";
service UserService {
  rpc GetUser(UserRequest) returns (UserResponse);
  rpc WatchUsers(WatchRequest) returns (stream UserEvent);
  rpc BatchCreate(stream UserRequest) returns (BatchResponse);
}
message UserRequest { string id = 1; repeated string fields = 2; }
message UserResponse {
  string id=1; string email=2; int64 created_at=3;
  map<string,string> metadata=4;
}`},
  {id:'dns',cat:'network',icon:'📖',name:'DNS + CDN',type:'Infrastructure',desc:'Domain Name System global distributed directory. DNSSEC, DNS over HTTPS (DoH), Anycast routing for CDN, edge caching, and GeoDNS load balancing.',tags:['DNSSEC','DoH','Anycast','CDN'],tagColors:['','green','purple','orange'],link:'https://www.cloudflare.com',year:1983,creator:'Paul Mockapetris / USC-ISI',license:'RFC',speed:99,adoption:100,perf:99},

  // SYSTEMS
  {id:'linux',cat:'systems',icon:'🐧',name:'Linux Kernel',type:'Operating System',desc:'Open-source monolithic kernel. CFS scheduler, cgroups, namespaces (foundation of containers), io_uring, eBPF, and ioctl drivers.',tags:['cgroups','eBPF','namespaces','io_uring'],tagColors:['','green','purple','orange'],link:'https://kernel.org',year:1991,creator:'Linus Torvalds',license:'GPL-2.0',speed:99,adoption:95,perf:99},
  {id:'ebpf',cat:'systems',icon:'🔬',name:'eBPF',type:'Kernel Technology',desc:'Extended Berkeley Packet Filter. Run sandboxed programs in kernel space. Used for networking (Cilium), observability (Pixie), security (Falco), and tracing.',tags:['Kernel','Tracing','Networking','XDP'],tagColors:['','green','purple','orange'],link:'https://ebpf.io',year:2014,creator:'Alexei Starovoitov / PLUMgrid',license:'GPL',speed:99,adoption:45,perf:100,code:`// eBPF program (libbpf C API)
SEC("tracepoint/syscalls/sys_enter_openat")
int trace_openat(struct trace_event_raw_sys_enter *ctx) {
    char fname[256];
    bpf_probe_read_user_str(fname, sizeof(fname),
        (void*)ctx->args[1]);
    bpf_printk("openat: %s\\n", fname);
    return 0;
}
// Cilium uses eBPF for K8s CNI
// Cloudflare uses XDP eBPF for DDoS mitigation (10Mpps)`},
  {id:'assembly',cat:'systems',icon:'⚡',name:'Assembly / NASM',type:'Low-Level Language',desc:'Machine-level programming. x86-64 instruction set, SIMD AVX-512 vector instructions, syscall interface, calling conventions, and reverse engineering.',tags:['x86-64','SIMD','Syscalls','NASM'],tagColors:['','green','purple','orange'],link:'https://www.nasm.us',year:1947,creator:'ENIAC team / IBM',license:'Open',speed:100,adoption:20,perf:100,code:`;; x86-64 NASM — SIMD vector addition
section .text
global vec_add
vec_add:        ; add 8 floats at once (AVX2)
    vmovups ymm0, [rdi]     ; load 8×f32 from a[]
    vmovups ymm1, [rsi]     ; load 8×f32 from b[]
    vaddps  ymm2, ymm0, ymm1; parallel add
    vmovups [rdx], ymm2     ; store to c[]
    vzeroupper
    ret`},
  {id:'wasm2',cat:'systems',icon:'🔩',name:'WASM Runtime (Wasmtime)',type:'Runtime',desc:'Standalone WebAssembly runtime by Bytecode Alliance. WASI system interface, component model, Cranelift JIT, and near-native performance on server.',tags:['WASI','Component Model','Cranelift','Sandboxed'],tagColors:['','green','purple','orange'],link:'https://wasmtime.dev',year:2019,creator:'Bytecode Alliance / Mozilla',license:'Apache-2.0',speed:96,adoption:35,perf:97},

  // MOBILE
  {id:'reactnative',cat:'mobile',icon:'📱',name:'React Native',type:'Cross-Platform',desc:'JavaScript framework for native mobile apps. New Architecture (JSI/Fabric), Hermes JS engine, Expo ecosystem, OTA updates via EAS.',tags:['JSI','Hermes','Expo','OTA'],tagColors:['','green','purple','orange'],link:'https://reactnative.dev',year:2015,creator:'Meta',license:'MIT',speed:80,adoption:75,perf:82},
  {id:'flutter',cat:'mobile',icon:'🦋',name:'Flutter',type:'Cross-Platform',desc:'Google\'s UI toolkit. Dart language, Skia/Impeller rendering, widget tree, 60/120fps, Web/Desktop/Mobile from one codebase, and Material 3.',tags:['Dart','Impeller','Widgets','Everywhere'],tagColors:['','green','purple','orange'],link:'https://flutter.dev',year:2018,creator:'Google',license:'BSD',speed:88,adoption:68,perf:90,code:`// Flutter Stateful Widget
class CounterPage extends StatefulWidget {
  const CounterPage({super.key});
  @override State<CounterPage> createState()=>_State();
}
class _State extends State<CounterPage> {
  int _n = 0;
  @override
  Widget build(BuildContext ctx) => Scaffold(
    appBar: AppBar(title: const Text('Counter')),
    body: Center(child: Text('$_n', style: const TextStyle(fontSize:72))),
    floatingActionButton: FloatingActionButton(
      onPressed: () => setState(()=>_n++),
      child: const Icon(Icons.add),
    ),
  );
}`},
  {id:'swiftui',cat:'mobile',icon:'🍎',name:'SwiftUI',type:'iOS Framework',desc:'Apple\'s declarative UI framework. Property wrappers (@State, @Binding, @Observable), Combine, Swift Data, StoreKit 2, and visionOS support.',tags:['Declarative','@Observable','Swift Data','visionOS'],tagColors:['','green','purple','orange'],link:'https://developer.apple.com/xcode/swiftui/',year:2019,creator:'Apple',license:'Proprietary',speed:90,adoption:60,perf:93},
];

const learningLinks = {
  react: 'https://react.dev/learn',
  vue: 'https://vuejs.org/tutorial/',
  angular: 'https://angular.dev/tutorials',
  nextjs: 'https://nextjs.org/learn',
  svelte: 'https://svelte.dev/tutorial',
  tailwind: 'https://tailwindcss.com/docs/installation/using-vite',
  typescript: 'https://www.typescriptlang.org/docs/handbook/intro.html',
  vite: 'https://vite.dev/guide/',
  redux: 'https://redux.js.org/tutorials/index',
  graphql: 'https://graphql.org/learn/',
  webpack: 'https://webpack.js.org/guides/getting-started/',
  webassembly: 'https://developer.mozilla.org/en-US/docs/WebAssembly',
  nodejs: 'https://nodejs.org/en/learn',
  express: 'https://expressjs.com/en/starter/installing.html',
  fastify: 'https://fastify.dev/docs/latest/Guides/Getting-Started/',
  nestjs: 'https://docs.nestjs.com/first-steps',
  django: 'https://docs.djangoproject.com/en/stable/intro/tutorial01/',
  fastapi: 'https://fastapi.tiangolo.com/tutorial/',
  spring: 'https://spring.io/guides',
  golang: 'https://go.dev/learn/',
  rust: 'https://www.rust-lang.org/learn',
  kafka: 'https://kafka.apache.org/quickstart',
  rabbitmq: 'https://www.rabbitmq.com/tutorials',
  mongodb: 'https://learn.mongodb.com/',
  postgres: 'https://www.postgresql.org/docs/current/tutorial.html',
  mysql: 'https://dev.mysql.com/doc/mysql-getting-started/en/',
  redis: 'https://redis.io/learn/',
  elasticsearch: 'https://www.elastic.co/guide/en/elasticsearch/reference/current/getting-started.html',
  cassandra: 'https://cassandra.apache.org/_/quickstart.html',
  neo4j: 'https://neo4j.com/docs/getting-started/',
  supabase: 'https://supabase.com/docs/guides/getting-started',
  docker: 'https://docs.docker.com/get-started/',
  kubernetes: 'https://kubernetes.io/docs/tutorials/kubernetes-basics/',
  terraform: 'https://developer.hashicorp.com/terraform/tutorials',
  githubactions: 'https://docs.github.com/en/actions/learn-github-actions',
  ansible: 'https://docs.ansible.com/ansible/latest/getting_started/index.html',
  prometheus: 'https://prometheus.io/docs/tutorials/getting_started/',
  python: 'https://docs.python.org/3/tutorial/',
  javascript: 'https://developer.mozilla.org/en-US/docs/Learn/JavaScript',
  java: 'https://dev.java/learn/',
  cpp: 'https://www.learncpp.com/',
  csharp: 'https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/tutorials/',
  swift: 'https://docs.swift.org/swift-book/documentation/the-swift-programming-language/guidedtour/',
  kotlin: 'https://kotlinlang.org/docs/getting-started.html',
  rustlang: 'https://www.rust-lang.org/learn',
  golang2: 'https://go.dev/learn/',
  pytorch: 'https://pytorch.org/tutorials/',
  tensorflow: 'https://www.tensorflow.org/tutorials',
  langchain: 'https://python.langchain.com/docs/tutorials/',
  huggingface: 'https://huggingface.co/learn',
  aws: 'https://aws.amazon.com/getting-started/',
  gcp: 'https://cloud.google.com/learn',
  azure: 'https://learn.microsoft.com/en-us/training/azure/',
  vercel: 'https://vercel.com/docs',
  owasp: 'https://owasp.org/www-project-top-ten/',
  jwt: 'https://jwt.io/introduction',
  https: 'https://developer.mozilla.org/en-US/docs/Web/Security/Transport_Layer_Security',
  zerotrust: 'https://www.nist.gov/publications/zero-trust-architecture',
  http3: 'https://developer.mozilla.org/en-US/docs/Glossary/HTTP_3',
  websockets: 'https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API',
  grpc: 'https://grpc.io/docs/what-is-grpc/introduction/',
  dns: 'https://www.cloudflare.com/learning/dns/what-is-dns/',
  linux: 'https://linuxjourney.com/',
  ebpf: 'https://ebpf.io/what-is-ebpf/',
  assembly: 'https://www.nasm.us/xdoc/2.16.03/html/nasmdoc0.html',
  wasm2: 'https://docs.wasmtime.dev/',
  reactnative: 'https://reactnative.dev/docs/getting-started',
  flutter: 'https://docs.flutter.dev/get-started/codelab',
  swiftui: 'https://developer.apple.com/tutorials/swiftui'
};

techs.forEach(tech => {
  tech.link = learningLinks[tech.id] || tech.link;
});

const timeline = [
  {year:'1947',title:'First Bug & Transistor',desc:'Grace Hopper finds first actual "bug" in Harvard Mark II. Bell Labs invents transistor, replacing vacuum tubes.'},
  {year:'1950',title:'Turing Test',desc:'Alan Turing proposes the imitation game, laying theoretical foundations for artificial intelligence.'},
  {year:'1957',title:'FORTRAN',desc:'IBM releases FORTRAN — the first high-level programming language, enabling scientists to write programs without assembly.'},
  {year:'1969',title:'ARPANET & Unix',desc:'ARPANET sends first message (SRI crashes on "LO"). Ken Thompson and Dennis Ritchie create Unix at Bell Labs.'},
  {year:'1972',title:'C Language',desc:'Dennis Ritchie creates C at Bell Labs. Still one of the most influential languages 50+ years later.'},
  {year:'1983',title:'TCP/IP & DNS',desc:'TCP/IP becomes the standard for ARPANET. Paul Mockapetris invents DNS. Internet as we know it begins.'},
  {year:'1989',title:'World Wide Web',desc:'Tim Berners-Lee invents HTTP, HTML, and URLs at CERN. The first web browser is WorldWideWeb (Nexus).'},
  {year:'1994',title:'SSL & E-Commerce',desc:'Netscape creates SSL (now TLS). First Amazon and eBay sales. The commercial internet explodes.'},
  {year:'1995',title:'Java, JavaScript, PHP',desc:'Sun releases Java (JVM/write-once). Brendan Eich writes JavaScript in 10 days. Rasmus creates PHP.'},
  {year:'2004',title:'Web 2.0 & Ajax',desc:'Gmail uses Ajax (XHR) for dynamic loading. Facebook launches. REST APIs and rich web apps emerge.'},
  {year:'2008',title:'V8 Engine & Chrome',desc:'Google releases V8 JS engine, making JavaScript 10x faster. Chrome browser launches.'},
  {year:'2009',title:'Node.js & MongoDB',desc:'Ryan Dahl creates Node.js (JS on server). MongoDB launches. NoSQL movement begins.'},
  {year:'2013',title:'Docker & React',desc:'Docker containers revolutionize deployment. React introduces Virtual DOM and component model.'},
  {year:'2014',title:'Kubernetes',desc:'Google open-sources Kubernetes (internal Borg). Container orchestration becomes the standard.'},
  {year:'2017',title:'WebAssembly',desc:'W3C standardizes WebAssembly. Near-native performance in browsers. Figma, Photoshop go web-native.'},
  {year:'2020',title:'Deno, Edge Computing',desc:'Ryan Dahl releases Deno to fix Node. Cloudflare Workers, Vercel Edge Functions — compute at the edge.'},
  {year:'2022',title:'ChatGPT & LLMs',desc:'OpenAI releases ChatGPT. LLMs go mainstream. AI-assisted coding (GitHub Copilot) transforms engineering.'},
  {year:'2024',title:'AI Agents & WASM Components',desc:'LLM agents automate complex tasks. WebAssembly Component Model enables universal plug-in architecture. Rust enters Linux kernel officially.'},
];

// === RENDER ===
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;',
    '<':'&lt;',
    '>':'&gt;',
    '"':'&quot;',
    "'":'&#39;'
  }[char]));
}

function mkCard(t) {
  const colorMap = t.tagColors||[];
  const tagsHTML = (t.tags||[]).map((tag,i)=>`<span class="tag ${colorMap[i]||''}">${escapeHTML(tag)}</span>`).join('');
  const codeHTML = t.code ? `
    <div class="code-block">
      ${escapeHTML(t.code)}
    </div>` : '';
  return `
  <div class="tech-card" id="card-${t.id}" data-name="${escapeHTML(t.name.toLowerCase())}" data-cat="${t.cat}" data-link="${escapeHTML(t.link)}" onclick="openCourse('${t.id}')">
    <div class="card-top">
      <div class="card-icon">${escapeHTML(t.icon)}</div>
      <div class="card-meta">
        <div class="card-name">${escapeHTML(t.name)}</div>
        <div class="card-type">${escapeHTML(t.type)}</div>
      </div>
    </div>
    <div class="card-desc">${escapeHTML(t.desc)}</div>
    <div class="card-tags">${tagsHTML}</div>
    <a class="card-link" href="${escapeHTML(t.link)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">
      🔗 Start Learning ↗
    </a>
    <div class="expand-details">
      <div class="detail-row"><span class="detail-label">Year</span><span class="detail-val">${escapeHTML(t.year||'—')}</span></div>
      <div class="detail-row"><span class="detail-label">Creator</span><span class="detail-val">${escapeHTML(t.creator||'—')}</span></div>
      <div class="detail-row"><span class="detail-label">License</span><span class="detail-val">${escapeHTML(t.license||'—')}</span></div>
      ${t.speed > 0 ? `
      <div class="perf-bar">
        <div class="perf-label"><span>Speed/Performance</span><span>${t.speed}%</span></div>
        <div class="bar-track"><div class="bar-fill speed" style="width:${t.speed}%"></div></div>
      </div>
      <div class="perf-bar">
        <div class="perf-label"><span>Industry Adoption</span><span>${t.adoption}%</span></div>
        <div class="bar-track"><div class="bar-fill adoption" style="width:${t.adoption}%"></div></div>
      </div>
      <div class="perf-bar">
        <div class="perf-label"><span>Runtime Efficiency</span><span>${t.perf}%</span></div>
        <div class="bar-track"><div class="bar-fill perf" style="width:${t.perf}%"></div></div>
      </div>` : ''}
      ${codeHTML}
    </div>
  </div>`;
}

function openCourse(id) {
  const el = document.getElementById('card-'+id);
  const url = el?.dataset.link;
  if(url) openLink(url);
}

function toggleCard(id) {
  const el = document.getElementById('card-'+id);
  el?.classList.toggle('expanded');
}

// Populate grids
const cats = ['frontend','backend','database','devops','language','ai','cloud','security','network','systems','mobile'];
cats.forEach(cat => {
  const grid = document.getElementById('grid-'+cat);
  if(grid) {
    grid.innerHTML = techs.filter(t=>t.cat===cat).map(mkCard).join('');
  }
});

// Timeline
const tlEl = document.getElementById('timeline');
tlEl.innerHTML = timeline.map(e=>`
  <div class="tl-item">
    <div class="tl-dot"></div>
    <div class="tl-year">${escapeHTML(e.year)}</div>
    <div class="tl-title">${escapeHTML(e.title)}</div>
    <div class="tl-desc">${escapeHTML(e.desc)}</div>
  </div>
`).join('');

// Search
function filterCards(q) {
  const query = q.toLowerCase().trim();
  document.querySelectorAll('.tech-card').forEach(card => {
    const text = card.textContent.toLowerCase();
    card.classList.toggle('hidden', query.length > 0 && !text.includes(query));
  });
}

// Section filter
let currentSection = 'all';
function showSection(sec, btn) {
  currentSection = sec;
  document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  const sections = document.querySelectorAll('.section[data-cat]');
  if(sec === 'all') {
    sections.forEach(s=>{ s.style.display='block'; });
    document.getElementById('sec-history').style.display='block';
    document.getElementById('sec-stack-viz').style.display='block';
  } else if(sec === 'history') {
    sections.forEach(s=>{ s.style.display='none'; });
    document.getElementById('sec-stack-viz').style.display='none';
    document.getElementById('sec-history').style.display='block';
  } else {
    document.getElementById('sec-history').style.display='none';
    document.getElementById('sec-stack-viz').style.display='none';
    sections.forEach(s=>{
      s.style.display = s.dataset.cat === sec ? 'block' : 'none';
    });
  }
}

// openLink polyfill
function openLink(url) { window.open(url,'_blank','noopener,noreferrer'); }

// Make visual stack cards and other data-open-link buttons clickable
document.addEventListener('click', e => {
  const target = e.target.closest('[data-open-link]');
  if (target) {
    openLink(target.dataset.openLink);
    return;
  }
});

// Animate bars on expand
document.addEventListener('click', e=>{
  if(e.target.closest('.tech-card')) {
    setTimeout(()=>{
      document.querySelectorAll('.bar-fill').forEach(b=>{
        const w = b.style.width;
        b.style.width = '0';
        requestAnimationFrame(()=>requestAnimationFrame(()=>{ b.style.width=w; }));
      });
    }, 50);
  }
});
