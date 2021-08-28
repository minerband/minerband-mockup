<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class MinerbandController extends AbstractController
{
    /**
     * @Route("/", name="minerband")
     * * @Route("/{route}", name="minerband_pages", requirements={"route"="^.+"})
     */
    public function index(Request $request, String $route = ''): Response
    {
        switch ($route) {
            case 'login':
                $title = "Login - Calculer votre hash et informez vous sur la crypto !";
                break;
            default:
                $title = "Minerband - Calculer votre hash et informez vous sur la crypto !";
                break;
        }
        return $this->render('base.html.twig', [
            'title' => $title,
        ]);
    }
}
