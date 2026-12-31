package frontend

import (
	"bytes"
	"embed"
	"io/fs"
	"net/http"
	"os"
	"path"
	"strings"
)

//go:embed dist
var webDir embed.FS

func WebDir() fs.FS {
	sub, _ := fs.Sub(webDir, "dist")
	return sub
}

var baseRefHtml = []byte(`<base href="/" />`)

func SpaHandler(webDir, basePath string) http.Handler {
	webFs := WebDir() // built-in directory
	if webDir != "" {
		webFs = os.DirFS(webDir) // user-requested directory
	}
	fileServer := http.FileServer(http.FS(webFs))

	rawIndex, err := fs.ReadFile(webFs, "index.html")
	if err != nil {
		panic("bad frontend build! index.html is missing")
	}

	// Override basePath to enable hosting in subpaths.
	// This is necessary so that the browser (via <base>) and the ReactRouter (via BASE_PATH) know about the subpath.
	// Note that the path must end in a trailing slash for <base> to work.
	if !bytes.Contains(rawIndex, baseRefHtml) {
		panic("bad frontend build! index.html should contain: " + string(baseRefHtml))
	}
	basePath = strings.TrimSuffix(basePath, "/")
	index := bytes.Replace(rawIndex, baseRefHtml, []byte(`<base href="`+basePath+`/">`), 1)

	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		p := strings.TrimPrefix(path.Clean(r.URL.Path), "/")
		isIndex := p == "" || p == "index.html"

		// Serve index.html for 404, to allow the SPA to show a nice page.
		stat, statErr := fs.Stat(webFs, p)
		exists := statErr == nil && !stat.IsDir()

		if isIndex || !exists {
			w.Header().Set("Content-Type", "text/html; charset=utf-8")
			_, _ = w.Write(index)
		} else {
			fileServer.ServeHTTP(w, r)
		}
	})
}
