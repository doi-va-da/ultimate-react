# Ultimate react
- react javascript
  - *.jsx: component react or function component react
  - *.js: function javascript

- react typescript
  - *.tsx: component react or function component react
  - *.ts: function javascript
  - Requirement define type

# Dependency
  - npm install --save {name package}
  - The dependencies object specifies the packages that you need to run your code.

# Devdependency
 - npm install --save-dev {name package}
 - The devDependencies object maps the packages that you will only need during the development of your project.

# package-lock.json
- nó dùng để lưu trữ, tracking các version của các packages sử dụng.


# npm 
package-lock.json

# yarn
yarn.lock

# Naming Convention
- PascalCase: Product, ProductDetail, Home, AboutUs..
  - use for: name file component react, name folder 
- camelCase:: product, productDetail, aboutUs, todoItem ...
  - use for: variable name, name function javascript, name file function javascript
- snake_case: first_name, last_name ...
  - use for: BE define model database
- kebab-case: product, about-us, contact-us ...
  - use for: path url

# Terms
- Single Page App (SPA) & Multiple Page App (MPA)

# Git

## Config

### use for global
- git config --global user.name 'xxx'
- git config --global user.email 'xxx'

### use for each project
- git config --local user.name 'xxx'
- git config --local user.email 'xxx'

### check config
- git config --list

## cmd
- git clone https://github.com/doi-va-da/ultimate-react.git: clone source code from remote repository into local PC
- git pull: allway pull lasted code  from remote repository into local PC
- git add . : add all files changes on staged area
- git commit -m "xxxxx": committed all files changes in local repository (.git file)
- git push: push all files in local repository up remote repository
- git checkout -b 'xxx' -> create a new branch
- git checkout 'xxx' -> switch branch

## Step to Step when working with new branch (task): task-login

```bash
# 1. pull latest code
$ git pull

# 2. create new branch from main branch
$ git branch --show-current
$ git checkout -b 'xxx'

# 3. add to staged area
$ git add .

# 4. commit on local repository
$ git commit -m "xxxx"

# 5. push code on remote repository
$ git push

# 6. create PR or MR
- Go to github
- Choose Pull Request -> Create Pull Request
```
# Gitflow workflow

- master/main: Stable branch -> use for PRODUCTION
- develop/dev: unstable branch, used for development, can be reset anytime with an announcement (connect with DB dev) [xx,xxx]
- uat: use for QC/QA or PM/BA Used for sanity testing before release to production. (connect with DB PRODUCTION)
- feature/n3KU1h76-8-sample-app-compose-component: Feature branch, used for developing a story (include bug)
- hotfix/CETE-xxxx: Hotfix branch when an incident occurs or bug fix on production env

# Implemment
1. Source code: FE side (react, tailwindcss)
  - portal: user can action
  - admin dashboard: admin, developer to management data
  - use Vite to create source code React Vite
2. Source code: BE side (.net, mysql)

# Select field
- choose one item
- choose multiple item
- allow clear
- allow search

# Taildwindcss 
- framework has utilies class css 
- class:
  - .flex - { display: flex }
  - .block - { display: block }
  - .items-center - { align-items: center }