# For simple Authentication

- To generate a strong JWT_SECRET, 
    `node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"`


- After defining schema.prisma
    `npx prisma generate`   <!--To generate prisma client-->
    `npx prisma db push`    <!--To pust schema to NeowDB-->

Run `npm run dev`
