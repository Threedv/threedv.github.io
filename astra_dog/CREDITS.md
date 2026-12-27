# A Day as a Dog

The park layout and all meshes, plant sprays, atmosphere, water, tracks, interface artwork, animal body, hand animation and scent system were made for this game. The skyline, river crossing and bridge are an interpretation of Seoul. The park is fictional.

All sounds are original. Web Audio generates the wind, leaves, water, footsteps, collar, breathing, sleeve and bicycle from noise and filtered resonances. There are no sampled recordings or music.

## Scanned materials

Poly Haven releases its assets under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). See the [asset license](https://polyhaven.com/license). Original files came from the download links in each asset's Poly Haven file manifest. These local WebP derivatives contain resized diffuse maps and, where present, a packed OpenGL normal XY and roughness map. The fleece was desaturated before coloring in the shader.

| Local name | Source | Artists |
| --- | --- | --- |
| path | [Leaf Scattered Gravel](https://polyhaven.com/a/leaf_scattered_gravel) | Dimitrios Savva |
| sod | [Sparse Grass](https://polyhaven.com/a/sparse_grass) | Amal Kumar |
| bark | [Bark Willow 02](https://polyhaven.com/a/bark_willow_02) | Charlotte Baglioni |
| oak | [Rough Wood](https://polyhaven.com/a/rough_wood) | Rob Tuytel |
| wool | [Knitted Fleece](https://polyhaven.com/a/knitted_fleece) | colormass, Rico Cilliers |
| stone | [Rock Boulder Dry](https://polyhaven.com/a/rock_boulder_dry) | Dimitrios Savva, Rico Cilliers |
| fabric | [Poly Wool Herringbone](https://polyhaven.com/a/poly_wool_herringbone) | colormass, Rico Cilliers |

## Libraries

[Three.js](https://threejs.org/) r180 renders the game. [Vite](https://vite.dev/) 7.3.8 builds the static files. The test runner uses [Playwright Core](https://github.com/microsoft/playwright) 1.66.1 under [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0). Playwright Core is only installed for development. The lockfile records the complete dependency versions. Development tools and their notices are included in their respective npm packages.

### Three.js

The MIT License

Copyright © 2010-2025 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

### Vite

MIT License

Copyright (c) 2019-present, VoidZero Inc. and Vite contributors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
