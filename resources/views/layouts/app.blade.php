<!DOCTYPE html>
<html lang="ru">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="csrf-token" content="{{ csrf_token() }}"/>
    <meta http-equiv="X-UA-Compatible" content="ie=edge">
    <link rel="canonical" href="{{ url()->current() }}" />
    <link rel="icon" type="image/x-icon" href="{{ asset('/' . settings('favicon', default: 'default-favicon.ico')) }}">
    @if(seo()->metaData()->getDescription())
        <meta name="description" content="{{ seo()->metaData()->getDescription() }}">
    @endif
    @if(seo()->metaData()->getKeywords())
        <meta name="keywords" content="{{ seo()->metaData()->getKeywords() }}">
    @endif
    @vite(['resources/scss/app.scss', 'resources/js/app.js'])
    <title>{{ seo()->metaData()->getTitle() ?? config('app.name') }}</title>
    {!! settings('counters') !!}
</head>
<body>
<div class="wrapper{{ !Route::is('index') ? ' page-content':'' }}" id="wrapper">
    <header class="header">
       <div class="container">
           <a href="/" class="logo">
               Страхование
           </a>
       </div>
    </header>
    <main class="content">
        @yield('app.content')
    </main>
    <footer class="footer">
        <div class="footer__container container">
            <a href="/" class="logo">
                Страхование
            </a>
        </div>
    </footer>
    <div id="feedback-popup" style="display: none;" class="vue_app">
        <feedback-form-component
                privacy-policy-link="{{ route('page.show', settings('policy_page', default: 1)) }}"></feedback-form-component>
    </div>
</div>
</body>
</html>
