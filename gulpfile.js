const gulp = require('gulp');
const dartSass = require('sass');
const gulpSass = require('gulp-sass');
const sass = gulpSass(dartSass);
const autoprefixer = require('gulp-autoprefixer');
const groupMedia = require('gulp-group-css-media-queries');
const cleanCSS = require('gulp-clean-css');
const sourcemaps = require('gulp-sourcemaps');
const rename = require('gulp-rename');
const plumber = require('gulp-plumber');
const htmlmin = require('gulp-htmlmin');
const imagemin = require('gulp-imagemin');
const svgSprite = require('gulp-svg-sprite');
const terser = require('gulp-terser');
const browserSync = require('browser-sync').create();
const del = require('del');

const paths = {
  html: {
    src: 'src/*.html',
    dist: 'dist/'
  },
  scss: {
    src: 'src/scss/**/*.scss',
    dist: 'dist/css/'
  },
  js: {
    src: 'src/js/**/*.js',
    dist: 'dist/js/'
  },
  images: {
    src: 'src/img/src/**/*.{jpg,jpeg,png,gif,svg,webp}',
    dist: 'dist/img/'
  },
  icons: {
    src: 'src/img/icons/*.svg',
    dist: 'dist/img/'
  },
  fonts: {
    src: 'src/fonts/**/*',
    dist: 'dist/fonts/'
  }
};

// ---------- HTML ----------
function html() {
  return gulp
    .src(paths.html.src)
    .pipe(plumber())
    .pipe(
      htmlmin({
        collapseWhitespace: true,
        removeComments: true
      })
    )
    .pipe(gulp.dest(paths.html.dist))
    .pipe(browserSync.stream());
}

// ---------- SCSS -> CSS ----------
function styles() {
  return gulp
    .src('src/scss/style.scss')
    .pipe(plumber())
    .pipe(sourcemaps.init())
    .pipe(sass({ outputStyle: 'expanded' }).on('error', sass.logError))
    .pipe(groupMedia())
    .pipe(
      autoprefixer({
        cascade: false,
        overrideBrowserslist: ['last 4 versions']
      })
    )
    .pipe(gulp.dest(paths.scss.dist))
    .pipe(cleanCSS({ level: 2 }))
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.scss.dist))
    .pipe(browserSync.stream());
}

// ---------- JS ----------
function scripts() {
  return gulp
    .src(paths.js.src)
    .pipe(plumber())
    .pipe(sourcemaps.init())
    .pipe(terser())
    .pipe(rename({ suffix: '.min' }))
    .pipe(sourcemaps.write('.'))
    .pipe(gulp.dest(paths.js.dist))
    .pipe(browserSync.stream());
}

// ---------- Оптимизация растровых изображений ----------
function images() {
  return gulp
    .src(paths.images.src, { encoding: false })
    .pipe(
      imagemin([
        imagemin.mozjpeg({ quality: 80, progressive: true }),
        imagemin.optipng({ optimizationLevel: 5 }),
        imagemin.svgo({
          plugins: [
            { name: 'removeViewBox', active: false },
            { name: 'cleanupIDs', active: false }
          ]
        })
      ])
    )
    .pipe(gulp.dest(paths.images.dist));
}

// ---------- SVG-спрайт (symbol) ----------
function sprite() {
  return gulp
    .src(paths.icons.src)
    .pipe(
      svgSprite({
        mode: {
          symbol: {
            sprite: 'sprite.svg',
            example: false
          }
        },
        shape: {
          transform: [
            {
              svgo: {
                plugins: [
                  { name: 'removeViewBox', active: false },
                  { name: 'removeUselessStrokeAndFill', active: false },
                  { name: 'cleanupIDs', active: false }
                ]
              }
            }
          ]
        }
      })
    )
    .pipe(gulp.dest(paths.icons.dist));
}

// ---------- Шрифты ----------
function fonts() {
  return gulp.src(paths.fonts.src).pipe(gulp.dest(paths.fonts.dist));
}

// ---------- Очистка dist ----------
function clean() {
  return del(['dist']);
}

// ---------- Локальный сервер + livereload ----------
function serve() {
  browserSync.init({
    server: { baseDir: 'dist' },
    notify: false,
    open: true
  });
}

// ---------- Слежение за файлами ----------
function watchFiles() {
  gulp.watch('src/**/*.html', html);
  gulp.watch(paths.scss.src, styles);
  gulp.watch(paths.js.src, scripts);
  gulp.watch(paths.images.src, images);
  gulp.watch(paths.icons.src, sprite);
  gulp.watch(paths.fonts.src, fonts);
}

const build = gulp.series(
  clean,
  gulp.parallel(html, styles, scripts, images, sprite, fonts)
);

const dev = gulp.series(build, gulp.parallel(watchFiles, serve));

exports.clean = clean;
exports.html = html;
exports.styles = styles;
exports.scripts = scripts;
exports.images = images;
exports.sprite = sprite;
exports.fonts = fonts;
exports.build = build;
exports.default = dev;
